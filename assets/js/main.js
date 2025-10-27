(function(){
  // Mobile menu toggle
  var menuBtn = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function(){
      var isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Dark mode toggle
  function setTheme(mode){
    var d = document.documentElement;
    if (mode === 'dark') {
      d.classList.add('dark');
    } else {
      d.classList.remove('dark');
    }
    try { localStorage.setItem('theme', mode); } catch(e){}
  }
  function toggleTheme(){
    var isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'light' : 'dark');
  }
  var t1 = document.getElementById('theme-toggle');
  var t2 = document.getElementById('theme-toggle-m');
  if (t1) t1.addEventListener('click', toggleTheme);
  if (t2) t2.addEventListener('click', toggleTheme);

  // Projects: See all / See less toggle
  var projToggle = document.getElementById('projects-toggle');
  var moreProjects = document.getElementById('more-projects');
  if (projToggle && moreProjects) {
    projToggle.addEventListener('click', function(){
      var willShow = moreProjects.classList.contains('hidden');
      moreProjects.classList.toggle('hidden');
      projToggle.setAttribute('aria-expanded', String(willShow));
      projToggle.textContent = willShow ? 'See less' : 'See all';
    });
  }
})();
