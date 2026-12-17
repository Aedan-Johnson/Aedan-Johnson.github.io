/* terminal.js
   Small bonus terminal. Open it with the Terminal button or the ` key.
   The same commands also work in the prompt inside the Contact box.
   Commands: help, whoami, projects, awards, resume, contact, goto, clear, exit.
   Everything here is also on the page through the normal nav. */
(function () {
  var panel = document.getElementById('terminal');
  var toggle = document.querySelector('.term-toggle');
  if (!panel || !toggle) return;

  var out = document.getElementById('terminal-out');
  var form = document.getElementById('terminal-form');
  var input = document.getElementById('terminal-input');
  var closeBtn = panel.querySelector('.terminal-close');
  var greeted = false;

  var LINKS = {
    resume: 'resume.pdf',
    github: 'https://github.com/Aedan-Johnson',
    linkedin: 'https://www.linkedin.com/in/aedan-johnson-6a194a334/',
    email: 'mailto:aedan.johnson@outlook.com'
  };
  var SECTIONS = ['about', 'awards', 'projects', 'experience', 'skills', 'interests', 'garage', 'contact'];

  // Both the pop up terminal and the prompt in Contact run the same commands.
  // makeShell ties a command runner to one output area.
  function makeShell(out, onExit) {
    function line(parts, cls) {
      var p = document.createElement('p');
      if (cls) p.className = cls;
      (Array.isArray(parts) ? parts : [parts]).forEach(function (part) {
        if (typeof part === 'string') { p.appendChild(document.createTextNode(part)); return; }
        var a = document.createElement('a');
        a.href = part.href;
        a.textContent = part.text;
        if (/^https?:|\.pdf$/.test(part.href)) { a.target = '_blank'; a.rel = 'noopener'; }
        p.appendChild(a);
      });
      out.appendChild(p);
      out.scrollTop = out.scrollHeight;
    }

    var COMMANDS = {
      help: function () {
        line('Commands:');
        line('  whoami     who I am');
        line('  projects   things I have built');
        line('  awards     competitions and recognition');
        line('  resume     open my resume (PDF)');
        line('  contact    email, GitHub, LinkedIn');
        line('  goto NAME  jump to a section (' + SECTIONS.join(', ') + ')');
        line('  clear      clear the screen');
        if (onExit) line('  exit       close the terminal');
      },
      whoami: function () {
        line('Aedan Johnson', 'ok');
        line('Cybersecurity & Networking student at MCTI, Brodheadsville, PA.');
        line('Certs: AWS, CCNA ITN, TestOut PC Pro. Competes in CyberPatriot and SkillsUSA.');
      },
      projects: function () {
        projectsFromPage().forEach(function (p) { line(['  ', { href: p.href, text: p.name }]); });
        line(['Details: ', { href: '#projects', text: 'Projects section' }]);
      },
      awards: function () {
        Array.prototype.forEach.call(document.querySelectorAll('#awards .award'), function (el) {
          line('  ' + el.querySelector('h3').textContent.trim() + ': ' + el.querySelector('p:last-child').textContent.trim());
        });
      },
      resume: function () {
        line(['Opening ', { href: LINKS.resume, text: 'resume.pdf' }, ' in a new tab.'], 'ok');
        window.open(LINKS.resume, '_blank', 'noopener');
      },
      contact: function () {
        line(['  email     ', { href: LINKS.email, text: 'aedan.johnson@outlook.com' }]);
        line(['  github    ', { href: LINKS.github, text: 'github.com/Aedan-Johnson' }]);
        line(['  linkedin  ', { href: LINKS.linkedin, text: 'linkedin.com/in/aedan-johnson-6a194a334' }]);
      },
      goto: function (arg) {
        if (SECTIONS.indexOf(arg) === -1) { line('usage: goto ' + SECTIONS.join('|')); return; }
        line('Jumping to ' + arg + '.', 'ok');
        goTo(arg);
      },
      clear: function () { out.textContent = ''; },
      exit: function () {
        if (onExit) onExit();
        else line('Nothing to exit here. Press ` for the pop up terminal.');
      }
    };
    COMMANDS.ls = COMMANDS.help;
    COMMANDS.cv = COMMANDS.resume;
    COMMANDS.cd = COMMANDS.goto;

    out.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (a && a.getAttribute('href').charAt(0) === '#') { e.preventDefault(); goTo(a.getAttribute('href').slice(1)); }
    });

    return {
      line: line,
      run: function (raw) {
        var text = raw.trim();
        if (!text) return;
        line(text, 'cmd');
        var parts = text.toLowerCase().split(/\s+/);
        var fn = COMMANDS[parts[0]];
        if (fn) fn(parts[1]);
        else if (SECTIONS.indexOf(parts[0]) !== -1) COMMANDS.goto(parts[0]);
        else line('command not found: ' + parts[0] + '. Try help.');
      }
    };
  }

  // Wire a form + input to a shell, with up/down arrow history.
  function bindForm(form, input, shell) {
    var history = [], hIndex = 0;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (input.value.trim()) { history.push(input.value); hIndex = history.length; }
      shell.run(input.value);
      input.value = '';
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' && hIndex > 0) { hIndex -= 1; input.value = history[hIndex]; e.preventDefault(); }
      else if (e.key === 'ArrowDown') {
        hIndex = Math.min(history.length, hIndex + 1);
        input.value = history[hIndex] || '';
        e.preventDefault();
      }
    });
  }

  function projectsFromPage() {
    return Array.prototype.map.call(document.querySelectorAll('#projects .project'), function (el) {
      var link = el.querySelector('a');
      return { name: el.querySelector('h3').textContent.trim(), href: link ? link.href : '#projects' };
    });
  }

  function goTo(id) {
    var target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  var shell = makeShell(out, function () { close(); });
  bindForm(form, input, shell);

  // Inline prompt in the Contact box.
  var cForm = document.getElementById('contact-form');
  var cInput = document.getElementById('contact-input');
  var cOut = document.getElementById('contact-out');
  if (cForm && cInput && cOut) bindForm(cForm, cInput, makeShell(cOut, null));

  function open() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (!greeted) {
      greeted = true;
      shell.line('Welcome. Type help to see what you can do.', 'ok');
    }
    input.focus();
  }
  function close() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }

  toggle.addEventListener('click', function () { panel.hidden ? open() : close(); });
  closeBtn.addEventListener('click', close);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { close(); return; }
    var tag = (e.target.tagName || '').toLowerCase();
    if (e.key === '`' && tag !== 'input' && tag !== 'textarea' && !e.target.isContentEditable) {
      e.preventDefault();
      panel.hidden ? open() : close();
    }
  });
})();
