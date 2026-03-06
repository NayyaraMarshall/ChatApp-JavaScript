# ChatApp Specification

## 1. Project Overview

**Project Name:** ChatApp  
**Type:** Web Application (Single Page Application)  
**Core Functionality:** A simple chat application supporting one-on-one and group messaging with localStorage persistence  
**Target Users:** Anyone needing a simple local chat application

## 2. UI/UX Specification

### Layout Structure

**Login Page:**
- Centered login form
- Username input field
- Login button

**Main Application Layout (after login):**
- **Header:** App name "ChatApp" at the top (full width)
- **Left Sidebar (25% width):** User list and group list
- **Chat Area (75% width):** Message display area
- **Message Input:** Fixed at bottom of chat area

### Visual Design

**Color Palette:**
- Primary: `#075E54` (WhatsApp green dark)
- Secondary: `#25D366` (WhatsApp green)
- Background: `#FFFFFF` (white)
- Sidebar Background: `#ECE5DD` (light beige)
- Message Sent: `#DCF8C6` (light green)
- Message Received: `#FFFFFF` (white)
- Text Primary: `#000000` (black)
- Text Secondary: `#667781` (gray)
- Border: `#E0E0E0` (light gray)

**Typography:**
- Font Family: Arial, sans-serif
- Header: 20px bold
- Sidebar Items: 14px
- Chat Messages: 14px
- Input: 14px

**Spacing:**
- Padding: 10px
- Margin: 5px
- Border Radius: 0px (minimalist)

### Components

**Login Screen:**
- Username input
- Login button

**Sidebar:**
- "Users" section header
- List of users (clickable)
- "Groups" section header
- "Create Group" button
- List of groups (clickable)
- "Logout" button at bottom

**Chat Area:**
- Current chat header (shows who/group you're chatting with)
- Message list (scrollable)
- Message bubble (sender name + message + timestamp)
- Message input field
- Send button

**Group Modal:**
- Group name input
- Member selection (checkboxes)
- Create button
- Cancel button

**Add/Remove Member Modal:**
- Member selection (checkboxes for adding)
- Current members list with remove button

## 3. Functionality Specification

### Core Features

**1. Login System:**
- User enters username (no password)
- Username stored in session (currentUser)
- If username doesn't exist in users list, create new user
- Redirect to main chat interface

**2. One-on-One Chat:**
- Display all registered users in sidebar
- Click user to start private chat
- Messages stored with: sender, receiver, content, timestamp
- Show sender name on each message

**3. Group Chat:**
- "Create Group" button opens modal
- Enter group name and select members
- Group stored with: name, members[], createdBy
- Group messages stored with: groupId, sender, content, timestamp
- Add member: select from users not in group
- Remove member: click remove button next to member

**4. Communication Info:**
- Show "Logged in as: [username]" in header
- Show "Chatting with: [username]" or "Group: [groupname]" above chat

### Data Structures (localStorage)

```typescript
interface User {
  username: string;
  createdAt: string;
}

interface Message {
  id: string;
  sender: string;
  receiver?: string;  // for private chat
  groupId?: string;   // for group chat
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
```

### localStorage Keys:
- `chatapp_users`: Array of User objects
- `chatapp_messages`: Array of Message objects
- `chatapp_groups`: Array of Group objects
- `chatapp_currentUser`: Current logged in username

## 4. Acceptance Criteria

1. ✅ User can login with username only
2. ✅ User can see list of other users in sidebar
3. ✅ User can select another user and send private messages
4. ✅ Private messages are persisted in localStorage
5. ✅ User can create a group with selected members
6. ✅ User can add members to existing group
7. ✅ User can remove members from group
8. ✅ User can send messages in group chat
9. ✅ Group messages are persisted in localStorage
10. ✅ Current logged-in user is displayed
11. ✅ Current chat target (user or group) is displayed
12. ✅ App has green/white WhatsApp-like theme
13. ✅ All data persists after page refresh

