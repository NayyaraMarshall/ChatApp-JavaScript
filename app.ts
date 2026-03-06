// =====================
// TypeScript Interfaces
// =====================

interface User {
  username: string;
  createdAt: string;
}

interface Message {
  id: string;
  sender: string;
  receiver?: string;
  groupId?: string;
  content: string;
  timestamp: string;
}

interface Group {
  id: string;
  name: string;
  members: string[];
  createdBy: string;
  createdAt: string;
}

// =====================
// Storage Keys
// =====================

const STORAGE_KEYS = {
  USERS: 'chatapp_users',
  MESSAGES: 'chatapp_messages',
  GROUPS: 'chatapp_groups',
  CURRENT_USER: 'chatapp_currentUser'
};

// =====================
// Global State
// =====================

let currentUser: string | null = null;
let currentChatTarget: { type: 'user' | 'group'; id: string } | null = null;

// =====================
// Utility Functions
// =====================

function getFromStorage<T>(key: string): T[] {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

function saveToStorage<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDate(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString();
}

// =====================
// User Functions
// =====================

function getUsers(): User[] {
  return getFromStorage<User>(STORAGE_KEYS.USERS);
}

function addUser(username: string): void {
  const users = getUsers();
  const existingUser = users.find(u => u.username === username);
  if (!existingUser) {
    users.push({ username, createdAt: new Date().toISOString() });
    saveToStorage(STORAGE_KEYS.USERS, users);
  }
}

function getCurrentUser(): string | null {
  return localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
}

function setCurrentUser(username: string): void {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, username);
  currentUser = username;
}

function logout(): void {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  currentUser = null;
  currentChatTarget = null;
}

// =====================
// Message Functions
// =====================

function getMessages(): Message[] {
  return getFromStorage<Message>(STORAGE_KEYS.MESSAGES);
}

function getPrivateMessages(user1: string, user2: string): Message[] {
  const messages = getMessages();
  return messages.filter(m => 
    (m.sender === user1 && m.receiver === user2) ||
    (m.sender === user2 && m.receiver === user1)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

function getGroupMessages(groupId: string): Message[] {
  const messages = getMessages();
  return messages.filter(m => m.groupId === groupId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

function sendPrivateMessage(sender: string, receiver: string, content: string): void {
  const messages = getMessages();
  messages.push({
    id: generateId(),
    sender,
    receiver,
    content,
    timestamp: new Date().toISOString()
  });
  saveToStorage(STORAGE_KEYS.MESSAGES, messages);
}

function sendGroupMessage(groupId: string, sender: string, content: string): void {
  const messages = getMessages();
  messages.push({
    id: generateId(),
    sender,
    groupId,
    content,
    timestamp: new Date().toISOString()
  });
  saveToStorage(STORAGE_KEYS.MESSAGES, messages);
}

// =====================
// Group Functions
// =====================

function getGroups(): Group[] {
  return getFromStorage<Group>(STORAGE_KEYS.GROUPS);
}

function createGroup(name: string, members: string[]): Group | null {
  if (!currentUser) return null;
  
  const groups = getGroups();
  const newGroup: Group = {
    id: generateId(),
    name,
    members,
    createdBy: currentUser,
    createdAt: new Date().toISOString()
  };
  groups.push(newGroup);
  saveToStorage(STORAGE_KEYS.GROUPS, groups);
  return newGroup;
}

function addMemberToGroup(groupId: string, member: string): boolean {
  const groups = getGroups();
  const group = groups.find(g => g.id === groupId);
  if (group && !group.members.includes(member)) {
    group.members.push(member);
    saveToStorage(STORAGE_KEYS.GROUPS, groups);
    return true;
  }
  return false;
}

function removeMemberFromGroup(groupId: string, member: string): boolean {
  const groups = getGroups();
  const group = groups.find(g => g.id === groupId);
  if (group) {
    group.members = group.members.filter(m => m !== member);
    saveToStorage(STORAGE_KEYS.GROUPS, groups);
    return true;
  }
  return false;
}

function getGroupById(groupId: string): Group | undefined {
  return getGroups().find(g => g.id === groupId);
}

// =====================
// UI Functions
// =====================

function showLoginScreen(): void {
  const app = document.getElementById('app')!;
  app.innerHTML = `
    <div class="login-container">
      <div class="login-box">
        <h1>ChatApp</h1>
        <input type="text" id="username-input" placeholder="Enter username" />
        <button id="login-btn">Login</button>
      </div>
    </div>
  `;
  
  document.getElementById('login-btn')!.addEventListener('click', handleLogin);
  document.getElementById('username-input')!.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
  });
}

function handleLogin(): void {
  const input = document.getElementById('username-input') as HTMLInputElement;
  const username = input.value.trim();
  
  if (username) {
    addUser(username);
    setCurrentUser(username);
    showMainApp();
  } else {
    alert('Please enter a username');
  }
}

function showMainApp(): void {
  const app = document.getElementById('app')!;
  app.innerHTML = `
    <div class="main-container">
      <div class="header">
        <h1>ChatApp</h1>
        <span id="current-user-info"></span>
      </div>
      <div class="content">
        <div class="sidebar">
          <div class="sidebar-section">
            <h3>Users</h3>
            <div id="user-list"></div>
          </div>
          <div class="sidebar-section">
            <h3>Groups</h3>
            <button id="create-group-btn" class="btn-secondary">Create Group</button>
            <div id="group-list"></div>
          </div>
          <div class="sidebar-section">
            <button id="logout-btn" class="btn-danger">Logout</button>
          </div>
        </div>
        <div class="chat-area">
          <div id="chat-header"></div>
          <div id="messages-container"></div>
          <div id="message-input-area">
            <input type="text" id="message-input" placeholder="Type a message" />
            <button id="send-btn">Send</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Event listeners
  document.getElementById('login-btn')?.addEventListener('click', handleLogin);
  document.getElementById('create-group-btn')!.addEventListener('click', showCreateGroupModal);
  document.getElementById('logout-btn')!.addEventListener('click', handleLogout);
  document.getElementById('send-btn')!.addEventListener('click', handleSendMessage);
  document.getElementById('message-input')!.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage();
  });
  
  renderSidebar();
}

function handleLogout(): void {
  logout();
  showLoginScreen();
}

function renderSidebar(): void {
  renderUserList();
  renderGroupList();
  updateCurrentUserInfo();
}

function updateCurrentUserInfo(): void {
  const info = document.getElementById('current-user-info');
  if (info && currentUser) {
    info.textContent = `Logged in as: ${currentUser}`;
  }
}

function renderUserList(): void {
  const userList = document.getElementById('user-list')!;
  const users = getUsers().filter(u => u.username !== currentUser);
  
  if (users.length === 0) {
    userList.innerHTML = '<div class="empty-list">No other users</div>';
    return;
  }
  
  userList.innerHTML = users.map(user => `
    <div class="sidebar-item ${currentChatTarget?.type === 'user' && currentChatTarget?.id === user.username ? 'active' : ''}" 
         data-username="${user.username}">
      <span class="user-icon">👤</span>
      <span>${user.username}</span>
    </div>
  `).join('');
  
  // Add click handlers
  userList.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      const username = item.getAttribute('data-username')!;
      selectUserChat(username);
    });
  });
}

function renderGroupList(): void {
  const groupList = document.getElementById('group-list')!;
  const groups = getGroups();
  
  if (groups.length === 0) {
    groupList.innerHTML = '<div class="empty-list">No groups</div>';
    return;
  }
  
  groupList.innerHTML = groups.map(group => `
    <div class="sidebar-item ${currentChatTarget?.type === 'group' && currentChatTarget?.id === group.id ? 'active' : ''}" 
         data-group-id="${group.id}">
      <span class="group-icon">👥</span>
      <span>${group.name}</span>
    </div>
  `).join('');
  
  // Add click handlers
  groupList.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      const groupId = item.getAttribute('data-group-id')!;
      selectGroupChat(groupId);
    });
  });
}

function selectUserChat(username: string): void {
  currentChatTarget = { type: 'user', id: username };
  renderSidebar();
  renderChat();
}

function selectGroupChat(groupId: string): void {
  currentChatTarget = { type: 'group', id: groupId };
  renderSidebar();
  renderChat();
}

function renderChat(): void {
  const chatHeader = document.getElementById('chat-header')!;
  const messagesContainer = document.getElementById('messages-container')!;
  
  if (!currentChatTarget) {
    chatHeader.innerHTML = '<div class="chat-info">Select a user or group to start chatting</div>';
    messagesContainer.innerHTML = '';
    return;
  }
  
  if (currentChatTarget.type === 'user') {
    chatHeader.innerHTML = `<div class="chat-info">Chatting with: ${currentChatTarget.id}</div>`;
    const messages = getPrivateMessages(currentUser!, currentChatTarget.id);
    renderMessages(messages, 'user');
  } else {
    const group = getGroupById(currentChatTarget.id);
    chatHeader.innerHTML = `
      <div class="chat-info">
        <span>Group: ${group?.name}</span>
        <button id="manage-members-btn" class="btn-small">Manage Members</button>
      </div>
    `;
    document.getElementById('manage-members-btn')!.addEventListener('click', showManageMembersModal);
    const messages = getGroupMessages(currentChatTarget.id);
    renderMessages(messages, 'group');
  }
}

function renderMessages(messages: Message[], chatType: 'user' | 'group'): void {
  const container = document.getElementById('messages-container')!;
  
  if (messages.length === 0) {
    container.innerHTML = '<div class="no-messages">No messages yet</div>';
    return;
  }
  
  container.innerHTML = messages.map(msg => {
    const isSent = msg.sender === currentUser;
    const senderName = msg.sender;
    const time = formatTimestamp(msg.timestamp);
    
    return `
      <div class="message ${isSent ? 'sent' : 'received'}">
        ${!isSent ? `<div class="message-sender">${senderName}</div>` : ''}
        <div class="message-content">${escapeHtml(msg.content)}</div>
        <div class="message-time">${time}</div>
      </div>
    `;
  }).join('');
  
  // Scroll to bottom
  container.scrollTop = container.scrollHeight;
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function handleSendMessage(): void {
  const input = document.getElementById('message-input') as HTMLInputElement;
  const content = input.value.trim();
  
  if (!content || !currentChatTarget || !currentUser) return;
  
  if (currentChatTarget.type === 'user') {
    sendPrivateMessage(currentUser, currentChatTarget.id, content);
  } else {
    sendGroupMessage(currentChatTarget.id, currentUser, content);
  }
  
  input.value = '';
  renderChat();
}

// =====================
// Modal Functions
// =====================

function showCreateGroupModal(): void {
  const users = getUsers().filter(u => u.username !== currentUser);
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <h2>Create Group</h2>
      <div class="form-group">
        <label>Group Name:</label>
        <input type="text" id="group-name-input" placeholder="Enter group name" />
      </div>
      <div class="form-group">
        <label>Select Members:</label>
        <div id="member-selection">
          ${users.map(u => `
            <label class="checkbox-label">
              <input type="checkbox" value="${u.username}" />
              ${u.username}
            </label>
          `).join('')}
        </div>
      </div>
      <div class="modal-buttons">
        <button id="create-group-submit" class="btn-primary">Create</button>
        <button id="create-group-cancel" class="btn-secondary">Cancel</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  document.getElementById('create-group-cancel')!.addEventListener('click', () => {
    modal.remove();
  });
  
  document.getElementById('create-group-submit')!.addEventListener('click', () => {
    const nameInput = document.getElementById('group-name-input') as HTMLInputElement;
    const name = nameInput.value.trim();
    const checkboxes = modal.querySelectorAll('#member-selection input:checked');
    const members = Array.from(checkboxes).map(cb => (cb as HTMLInputElement).value);
    
    if (name && members.length > 0) {
      const group = createGroup(name, members);
      if (group) {
        modal.remove();
        renderSidebar();
        selectGroupChat(group.id);
      }
    } else {
      alert('Please enter group name and select at least one member');
    }
  });
}

function showManageMembersModal(): void {
  if (!currentChatTarget || currentChatTarget.type !== 'group') return;
  
  const group = getGroupById(currentChatTarget.id);
  if (!group) return;
  
  const allUsers = getUsers().filter(u => u.username !== currentUser);
  const nonMembers = allUsers.filter(u => !group.members.includes(u.username));
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <h2>Manage Members: ${group.name}</h2>
      <div class="form-group">
        <label>Current Members:</label>
        <div id="current-members">
          ${group.members.map(m => `
            <div class="member-item">
              <span>${m}</span>
              <button class="btn-danger btn-small remove-member" data-member="${m}">Remove</button>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="form-group">
        <label>Add Members:</label>
        <div id="add-members">
          ${nonMembers.length > 0 ? nonMembers.map(u => `
            <label class="checkbox-label">
              <input type="checkbox" value="${u.username}" />
              ${u.username}
            </label>
          `).join('') : '<div class="empty-list">No users to add</div>'}
        </div>
      </div>
      <div class="modal-buttons">
        <button id="add-members-submit" class="btn-primary">Add Selected</button>
        <button id="manage-members-cancel" class="btn-secondary">Close</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Remove member handlers
  modal.querySelectorAll('.remove-member').forEach(btn => {
    btn.addEventListener('click', () => {
      const member = btn.getAttribute('data-member')!;
      removeMemberFromGroup(group.id, member);
      modal.remove();
      showManageMembersModal();
    });
  });
  
  document.getElementById('manage-members-cancel')!.addEventListener('click', () => {
    modal.remove();
  });
  
  document.getElementById('add-members-submit')!.addEventListener('click', () => {
    const checkboxes = modal.querySelectorAll('#add-members input:checked');
    const membersToAdd = Array.from(checkboxes).map(cb => (cb as HTMLInputElement).value);
    
    if (membersToAdd.length > 0) {
      membersToAdd.forEach(m => addMemberToGroup(group.id, m));
      modal.remove();
      renderChat();
    } else {
      alert('Please select at least one member to add');
    }
  });
}

// =====================
// Initialize App
// =====================

function init(): void {
  currentUser = getCurrentUser();
  
  if (currentUser) {
    showMainApp();
  } else {
    showLoginScreen();
  }
}

// Start the app
document.addEventListener('DOMContentLoaded', init);

