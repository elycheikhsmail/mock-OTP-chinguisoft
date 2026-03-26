"use client";

import { useEffect, useState } from "react";
import type { SmsMessage } from "@/lib/smsStore";

export default function PhoneSimulator() {
  const [targetPhone, setTargetPhone] = useState("44800028");
  const [messages, setMessages] = useState<SmsMessage[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchMessages = async (showLoadingState = false) => {
    if (!targetPhone) return;
    if (showLoadingState) setLoading(true);

    try {
      const res = await fetch(`/api/messages?phone=${targetPhone}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
      }
    } catch (error) {
      console.error("Erreur de récupération des SMS:", error);
    } finally {
      if (showLoadingState) setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (!targetPhone) return;
    fetchMessages(true);
    const intervalId = setInterval(() => {
      fetchMessages(false);
    }, 3000);
    return () => clearInterval(intervalId);
  }, [targetPhone]);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    fetchMessages(true);
  };

  const formatTime = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  };

  const [currentTime, setCurrentTime] = useState("");
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: false }));
    };
    updateTime();
    const t = setInterval(updateTime, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col xl:flex-row items-center justify-center w-full gap-8 font-sans">
      
      {/* Settings Section */}
      <div className="w-full max-w-[340px] xl:max-w-xs bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
        <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Contrôle du Simulateur</h2>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Numéro de téléphone surveillé
          </label>
          <input
            type="text"
            value={targetPhone}
            onChange={(e) => setTargetPhone(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 44800028"
          />
          <p className="text-xs text-gray-500 mt-2">
            Changez le numéro pour voir les SMS qui y ont été envoyés.
          </p>
        </div>

        <button
          onClick={handleManualRefresh}
          className="mt-2 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg transition-colors font-medium shadow-sm"
          disabled={loading || isRefreshing}
        >
          {isRefreshing || loading ? (
             <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
          ) : (
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
             </svg>
          )}
          Rafraîchir manuellement
        </button>

        <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-sm rounded-lg flex items-start gap-2 border border-blue-100">
           <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           <p>Mise à jour automatique (3s).</p>
        </div>
      </div>

      {/* Realistic Phone Mockup */}
      <div className="relative w-[340px] h-[700px] bg-black rounded-[3.5rem] p-3 shadow-2xl shrink-0 border-4 border-gray-800 ring-2 ring-gray-900/50">
        
        {/* Notch & Sensors */}
        <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-20">
          <div className="w-36 h-6 bg-black rounded-b-3xl relative flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-800"></div>
            <div className="w-12 h-1.5 rounded-full bg-gray-800"></div>
          </div>
        </div>

        {/* Screen */}
        <div className="relative w-full h-full bg-white rounded-[2.8rem] overflow-hidden flex flex-col">
          
          {/* Status Bar */}
          <div className="h-12 w-full pt-1 px-6 flex items-center justify-between text-black font-semibold text-xs z-10 bg-white/95 backdrop-blur-sm shadow-sm relative">
            <span>{currentTime || "12:00"}</span>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21L15.6 16.2C14.6 15.4 13.4 15 12 15C10.6 15 9.4 15.4 8.4 16.2L12 21ZM12 3C7.95 3 4.21 4.34 1.2 6.6L3 9C5.5 7.12 8.62 6 12 6C15.38 6 18.5 7.12 21 9L22.8 6.6C19.79 4.34 16.05 3 12 3ZM12 9C9.3 9 6.81 9.89 4.8 11.4L6.6 13.8C8.1 12.67 9.97 12 12 12C14.03 12 15.9 12.67 17.4 13.8L19.2 11.4C17.19 9.89 14.7 9 12 9Z" />
              </svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14.5C15.5 15.33 14.83 16 14 16H4C3.17 16 2.5 15.33 2.5 14.5V9.5C2.5 8.67 3.17 8 4 8H14C14.83 8 15.5 8.67 15.5 9.5V14.5ZM16.5 11.72V12.28C17.7 12.35 19.5 13 19.5 13V11C19.5 11 17.7 11.65 16.5 11.72Z" />
              </svg>
            </div>
          </div>

          {/* App Header */}
          <div className="bg-white/95 backdrop-blur-md border-b border-gray-100 p-4 pt-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Messages</h1>
            <p className="text-sm text-gray-500 font-medium mt-1 uppercase tracking-wider">{targetPhone}</p>
          </div>

          {/* Messages List Area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-[#f4f4f5]">
            {loading && messages.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
                 <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
               </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <p className="text-center font-medium">Aucun SMS reçu pour le moment</p>
              </div>
            ) : (
              [...messages].reverse().map((msg) => {
                const isRTL = msg.lang === "ar";
                return (
                  <div key={msg.id} className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold text-center mt-2 mb-3">
                      {formatTime(msg.timestamp)}
                    </span>
                    <div className="flex items-end gap-2 w-full">
                      <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs shrink-0 self-start mt-4">
                        {msg.sender.charAt(0)}
                      </div>
                      <div className="max-w-[75%] flex flex-col items-start">
                        <span className="text-xs text-gray-500 ml-1 mb-1 font-medium">{msg.sender}</span>
                        <div 
                          className={`bg-white text-gray-800 p-3 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 leading-snug w-full 
                            ${isRTL ? 'text-right' : 'text-left'}`}
                          dir={isRTL ? 'rtl' : 'ltr'}
                        >
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Home indicator */}
          <div className="h-6 w-full flex items-center justify-center pb-2 bg-[#f4f4f5]">
             <div className="w-1/3 h-1 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
