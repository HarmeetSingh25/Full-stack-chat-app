import React, { useEffect } from 'react';
import { useChat } from "../../features/chat/hooks/useChat.js";

const Sidebar = () => {
   const { ChatLists, chats } = useChat();

   useEffect(() => {
      ChatLists();
   }, []);

   // Function to get initials from name
   const getInitials = (name) => {
      if (!name) return '?';
      return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
   };

   // A function to generate a consistent color based on name string
   const getAvatarColor = (name) => {
      if (!name) return 'bg-gray-400';
      const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500', 'bg-rose-500', 'bg-cyan-500'];
      let hash = 0;
      for (let i = 0; i < name.length; i++) {
          hash = name.charCodeAt(i) + ((hash << 5) - hash);
      }
      return colors[Math.abs(hash) % colors.length];
   };

   return (
      <aside className="w-[320px] lg:w-[350px] h-full bg-white border-r border-gray-200 flex flex-col shadow-sm flex-shrink-0">
         {/* Header */}
         <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
            <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Messages</h2>
            <button className="p-2 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-100 hover:text-blue-600 transition-colors shadow-sm border border-gray-100" title="New Chat">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
               </svg>
            </button>
         </div>

         {/* Search Bar */}
         <div className="p-4 border-b border-gray-100 bg-gray-50/50">
            <div className="relative">
               <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none">
                     <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
               </span>
               <input 
                  type="text" 
                  placeholder="Search chats..." 
                  className="w-full py-2.5 pl-10 pr-4 bg-white border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm placeholder-gray-400"
               />
            </div>
         </div>

         {/* Chat List */}
         <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-1">
            {!chats || chats.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4">
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center">
                     <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                     </svg>
                  </div>
                  <div>
                     <div className="text-gray-800 font-semibold text-lg">No chats yet</div>
                     <p className="text-sm text-gray-500 mt-1">Start a new conversation with a friend.</p>
                  </div>
               </div>
            ) : (
               chats?.map((chat) => (
                  <div 
                     key={chat._id} 
                     className="flex items-center gap-3 p-3 hover:bg-blue-50/80 rounded-xl cursor-pointer transition-all duration-200 group border border-transparent hover:border-blue-100"
                  >
                     {/* Avatar */}
                     <div className={`relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-medium text-lg ${getAvatarColor(chat.name)} shadow-sm ring-2 ring-white`}>
                        {getInitials(chat.name)}
                        {/* Optional Online Indicator */}
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                     </div>
                     
                     {/* Chat Info */}
                     <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                           <h3 className="text-sm font-semibold text-gray-900 truncate pr-2 group-hover:text-blue-700 transition-colors">
                              {chat.name}
                           </h3>
                           <span className="text-xs font-medium text-gray-400 whitespace-nowrap">
                              Now
                           </span>
                        </div>
                        <div className="flex items-center justify-between">
                           <p className="text-sm text-gray-500 truncate pr-4">
                              Tap to open conversation...
                           </p>
                           {/* Optional Unread Badge Placeholder */}
                           {/* <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm">2</div> */}
                        </div>
                     </div>
                  </div>
               ))
            )}
         </div>
      </aside>
   );
};

export default Sidebar;
