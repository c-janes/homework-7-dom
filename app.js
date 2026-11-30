document.addEventListener('DOMContentLoaded', () => {
  // 1. Button updates visible text content
  const toggleModeBtn = document.getElementById('toggle-mode-btn');
  const statusMessage = document.getElementById('status-message');
  const modes = [
    'Current mode: Standard Study Session',
    'Current mode: Deep Focus Sprint',
    'Current mode: Quick Review & Break'
  ];
  let modeIndex = 0;

  toggleModeBtn.addEventListener('click', () => {
    modeIndex = (modeIndex + 1) % modes.length;
    statusMessage.textContent = modes[modeIndex];
  });

  // 2. Live style changes as user types
  const accentInput = document.getElementById('accent-input');
  const accentPreview = document.getElementById('accent-preview');

  accentInput.addEventListener('input', () => {
    const rawValue = accentInput.value.trim();
    const lowerValue = rawValue.toLowerCase();

    accentPreview.textContent = rawValue ? `Preview: ${rawValue}` : 'Live Preview Badge';
    accentPreview.classList.toggle('accent-active', rawValue.length > 0);

    if (lowerValue === 'focus') {
      accentPreview.style.borderColor = '#38b2ac';
      accentPreview.style.backgroundColor = '#1d3b3a';
    } else if (rawValue.length > 0) {
      accentPreview.style.borderColor = rawValue;
      accentPreview.style.backgroundColor = '#2d2a3e';
    } else {
      accentPreview.style.borderColor = '#4a5568';
      accentPreview.style.backgroundColor = '#252530';
    }
  });

  // 3. Dynamic list with createElement, appendChild, and item removal
  const itemInput = document.getElementById('item-input');
  const addItemBtn = document.getElementById('add-item-btn');
  const itemList = document.getElementById('item-list');

  function addListItem() {
    const text = itemInput.value.trim();
    if (!text) {
      return;
    }

    const listItem = document.createElement('li');
    const itemText = document.createElement('span');
    itemText.textContent = text;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      listItem.remove();
    });

    listItem.appendChild(itemText);
    listItem.appendChild(removeBtn);
    itemList.appendChild(listItem);

    itemInput.value = '';
    itemInput.focus();
  }

  addItemBtn.addEventListener('click', addListItem);
  itemInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addListItem();
    }
  });
});
