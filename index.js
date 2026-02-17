const tabButtons = document.querySelectorAll('.tab-button');
const panels = document.querySelectorAll('.auth-panel');
const inlineSwitches = document.querySelectorAll('.inline-switch');
function activatePanel(targetSelector) {
    panels.forEach(panel => {
        panel.classList.toggle('active', '#' + panel.id === targetSelector);
    });
    tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-target') === targetSelector);
    });
}
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        activatePanel(button.getAttribute('data-target'));
    });
});
inlineSwitches.forEach(button => {
    button.addEventListener('click', () => {
        activatePanel(button.getAttribute('data-target'));
    });
});