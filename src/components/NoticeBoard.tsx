"use client";

import { Bell, ChevronRight, Calendar, Megaphone } from "lucide-react";

const notices = [
  { id: 1, title: "AGM 2026 Scheduled for June 15", date: "May 10, 2026", urgent: true },
  { id: 2, title: "New Interest Rates effective from June", date: "May 08, 2026", urgent: false },
  { id: 3, title: "Branch closed on Buddha Purnima", date: "May 05, 2026", urgent: false },
  { id: 4, title: "KYC Update mandatory for all members", date: "May 01, 2026", urgent: true },
];

export default function NoticeBoard() {
  return (
    <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-primary p-5 md:p-6 flex items-center justify-between">
        <div className="flex items-center gap-3 text-white">
           <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <Megaphone size={18} className="text-secondary" />
           </div>
           <h3 className="text-lg font-bold">Notice Board</h3>
        </div>
        <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center animate-pulse">
           <Bell size={14} fill="currentColor" />
        </div>
      </div>

      {/* Notices List */}
      <div className="divide-y divide-gray-50">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className="p-4 md:p-5 hover:bg-gray-50 transition-colors cursor-pointer group"
          >
            <div className="flex gap-3 items-start">
               <div className={`mt-2 w-2 h-2 rounded-full shrink-0 ${notice.urgent ? "bg-red-500" : "bg-primary"}`}></div>
               <div className="space-y-1 flex-grow min-w-0">
                  <h4 className="font-bold text-primary text-sm leading-snug line-clamp-2">
                    {notice.title}
                  </h4>
                  <div className="flex items-center gap-2 flex-wrap">
                     <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        <Calendar size={10} /> {notice.date}
                     </div>
                     {notice.urgent && (
                       <span className="text-[9px] font-extrabold bg-red-100 text-red-600 px-2 py-0.5 rounded-full uppercase tracking-widest">Urgent</span>
                     )}
                  </div>
               </div>
               <ChevronRight size={16} className="text-gray-300 shrink-0 mt-1" />
            </div>
          </div>
        ))}
      </div>

      {/* Footer Button */}
      <div className="p-4 md:p-5 border-t border-gray-50">
         <button className="w-full py-3 rounded-xl border-2 border-gray-100 text-gray-400 text-sm font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
            All Announcements <ChevronRight size={16} />
         </button>
      </div>
    </div>
  );
}
