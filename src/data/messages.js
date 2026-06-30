export const notifications = [
  {
    id: "n1",
    type: "application",
    message: "Priya Sharma applied to your 'Badminton Partner Needed' request",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    time: "5 minutes ago",
    read: false,
    link: "/requests/r1"
  },
  {
    id: "n2",
    type: "message",
    message: "Rahul Verma sent you a message",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",
    time: "1 hour ago",
    read: false,
    link: "/messages"
  },
  {
    id: "n3",
    type: "review",
    message: "Ananya Iyer left you a 5-star review",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",
    time: "3 hours ago",
    read: true,
    link: "/profile"
  },
  {
    id: "n4",
    type: "save",
    message: "14 people saved your 'Badminton Partner' request",
    avatar: null,
    time: "Yesterday",
    read: true,
    link: "/my-requests"
  },
  {
    id: "n5",
    type: "system",
    message: "Your profile is now verified! ✅ You'll get better visibility.",
    avatar: null,
    time: "2 days ago",
    read: true,
    link: "/profile"
  }
];

export const conversations = [
  {
    id: "c1",
    userId: "u2",
    name: "Priya Sharma",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    lastMessage: "Sure! Let's meet at Gold's Gym tomorrow at 6:30 PM 💪",
    time: "5m",
    unread: 2,
    online: true
  },
  {
    id: "c2",
    userId: "u3",
    name: "Rahul Verma",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",
    lastMessage: "I've reviewed your project requirements. Let's hop on a call?",
    time: "1h",
    unread: 1,
    online: true
  },
  {
    id: "c3",
    userId: "u5",
    name: "Vikram Singh",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
    lastMessage: "The Ladakh trip itinerary looks great! Count me in.",
    time: "3h",
    unread: 0,
    online: false
  },
  {
    id: "c4",
    userId: "u4",
    name: "Ananya Iyer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",
    lastMessage: "Bonjour! Ready for our French session on Wednesday?",
    time: "1d",
    unread: 0,
    online: true
  }
];

export const messages = {
  c1: [
    { id: "m1", from: "u2", text: "Hi! I saw your gym partner request.", time: "6:10 PM", read: true },
    { id: "m2", from: "me", text: "Hey Priya! Yes, I'm looking for someone for evening sessions.", time: "6:12 PM", read: true },
    { id: "m3", from: "u2", text: "Perfect! I go to Gold's Gym in Andheri West. Are you nearby?", time: "6:13 PM", read: true },
    { id: "m4", from: "me", text: "Yes! I live in Andheri East. That works great.", time: "6:15 PM", read: true },
    { id: "m5", from: "u2", text: "Sure! Let's meet at Gold's Gym tomorrow at 6:30 PM 💪", time: "6:18 PM", read: false }
  ]
};
