/**
 * Digital Portfolio CNS - Nguyễn Thảo Vân
 * Class: VNU1001_E252028
 * Interactive Tab Navigation & Page Adjustments
 */

document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.section');

  // Tab switching logic
  function showSection(targetId) {
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      // Remove active class from all nav items
      navItems.forEach(nav => nav.classList.remove('active'));
      // Add active class to current nav item
      const activeNav = document.querySelector(`.nav-item[href="#${targetId}"]`);
      if (activeNav) activeNav.classList.add('active');

      // Hide all sections
      sections.forEach(sec => {
        sec.classList.remove('active');
      });

      // Show target section
      targetSection.classList.add('active');

      // Scroll to top smoothly
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('href').substring(1);
      showSection(targetId);
      window.location.hash = targetId;
    });
  });

  // Keyboard navigation
  const sectionIds = Array.from(sections).map(s => s.id);
  document.addEventListener('keydown', (e) => {
    if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
    const current = sectionIds.findIndex(id => document.getElementById(id)?.classList.contains('active'));
    if (current === -1) return;
    
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (current + 1) % sectionIds.length;
      showSection(sectionIds[next]);
      window.location.hash = sectionIds[next];
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (current - 1 + sectionIds.length) % sectionIds.length;
      showSection(sectionIds[prev]);
      window.location.hash = sectionIds[prev];
    }
  });

  // Handle URL hashes on page load
  const hash = window.location.hash;
  if (hash) {
    const targetId = hash.substring(1);
    showSection(targetId);
  } else if (sections.length > 0) {
    showSection(sectionIds[0]);
  }
});
