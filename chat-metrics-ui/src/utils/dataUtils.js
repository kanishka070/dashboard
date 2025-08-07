export const generateMockData = () => {
  const baseData = [
    { id: 1, totalChats: 29, date: '10-08-2025', readChats: 28, unreadChats: 1, repeatedChats: 11 },
    { id: 2, totalChats: 29, date: '25-08-2025', readChats: 11, unreadChats: 8, repeatedChats: 8 },
    { id: 3, totalChats: 29, date: '21-08-2025', readChats: 18, unreadChats: 10, repeatedChats: 5 },
    { id: 4, totalChats: 29, date: '18-08-2025', readChats: 9, unreadChats: 5, repeatedChats: 10 },
    { id: 5, totalChats: 29, date: '21-08-2025', readChats: 32, unreadChats: 5, repeatedChats: 12 },
    { id: 6, totalChats: 25, date: '04-08-2025', readChats: 20, unreadChats: 3, repeatedChats: 7 },
    { id: 7, totalChats: 31, date: '05-08-2025', readChats: 25, unreadChats: 4, repeatedChats: 9 },
    { id: 8, totalChats: 27, date: '06-08-2025', readChats: 22, unreadChats: 3, repeatedChats: 8 },
    { id: 9, totalChats: 33, date: '07-08-2025', readChats: 28, unreadChats: 3, repeatedChats: 11 },
    { id: 10, totalChats: 28, date: '08-08-2025', readChats: 24, unreadChats: 2, repeatedChats: 10 },
  ];

  // Generate additional mock data
  const additionalData = Array.from({ length: 40 }, (_, i) => ({
    id: i + 11,
    totalChats: Math.floor(Math.random() * 25) + 20,
    date: `${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}-08-2025`,
    readChats: Math.floor(Math.random() * 30) + 5,
    unreadChats: Math.floor(Math.random() * 15) + 1,
    repeatedChats: Math.floor(Math.random() * 12) + 1,
  }));

  return [...baseData, ...additionalData];
};