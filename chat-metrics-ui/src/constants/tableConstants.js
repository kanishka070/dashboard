export const FILTER_COLUMNS = [
  { key: 'totalChats', label: 'Total Chats' },
  { key: 'date', label: 'Date' },
  { key: 'readChats', label: 'Read Chats' },
  { key: 'unreadChats', label: 'Unread Chats' },
  { key: 'repeatedChats', label: 'Repeated Chats' }
];

export const FILTER_OPERATORS = [
  { key: 'contains', label: 'contains' },
  { key: 'equals', label: 'equals' },
  { key: 'greater', label: 'greater than' },
  { key: 'less', label: 'less than' },
  { key: 'greaterEqual', label: 'greater or equal' },
  { key: 'lessEqual', label: 'less or equal' }
];

export const DEFAULT_COLUMNS = [
  { key: 'totalChats', label: 'Total Chats', canHide: true },
  { key: 'date', label: 'Date', canHide: true },
  { key: 'readChats', label: 'Read Chats', canHide: true },
  { key: 'unreadChats', label: 'Unread Chats', canHide: true },
  { key: 'repeatedChats', label: 'Repeated Chats', canHide: true }
];