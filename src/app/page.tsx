"use client";

import { useState } from "react";
import PhoneSimulator from "@/components/PhoneSimulator";

export default function Home() {
  const [phone, setPhone] = useState("44800028");
  const [lang, setLang] = useState<"ar" | "fr">("ar");
  const [code, setCode] = useState("");
  const [validationKey, setValidationKey] = useState("session_abc123");
  const [validationToken, setValidationToken] = useState("demo-token");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch(`/api/sms/validation/${validationKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Validation-token": validationToken,
        },
        body: JSON.stringify({
          phone,
          lang,
          code: code.trim() === "" ? undefined : code,
        }),
      });

      const data = await res.json();
      setResponse({ status: res.status, data });
    } catch (error) {
      setResponse({ error: "Erreur réseau ou serveur injoignable." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col 2xl:flex-row items-center justify-center p-4 xl:p-8 gap-8 font-sans text-gray-900">
      
      {/* Panneau Principal de Test */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 shrink-0">
        
        {/* Colonne de Gauche : Le Formulaire */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-extrabold text-blue-600 tracking-tight">API Test Panel</h1>
            <p className="text-sm text-gray-500 font-medium">
              Simulateur interactif pour l'API Chinguisoft SMS OTP.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Headers Configuration */}
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg flex flex-col gap-3">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Configuration Requête</h3>
              
              <div>
                <label className="block text-sm font-semibold mb-1">Validation Key (URL param)</label>
                <input
                  type="text"
                  value={validationKey}
                  onChange={(e) => setValidationKey(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Validation-token (Header)</label>
                <input
                  type="text"
                  value={validationToken}
                  onChange={(e) => setValidationToken(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white font-mono text-gray-600"
                  required
                />
                <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
                  Par défaut, l'API mock accepte `demo-token` comme valide.
                </p>
              </div>
            </div>

            {/* Body Configuration */}
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-gray-800">Numéro de téléphone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none flex-1 transition-all"
                    placeholder="Ex: 44800028"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-gray-800">Langue</label>
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value as "ar" | "fr")}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none flex-1 bg-white cursor-pointer"
                  >
                    <option value="ar">العربية (AR)</option>
                    <option value="fr">Français (FR)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-800">Code (Optionnel)</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder-gray-300"
                  placeholder="Laissez vide pour générer aléatoirement..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full flex items-center justify-center py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-transform active:scale-[0.98] shadow-md border-b-4 border-blue-800 disabled:opacity-70 disabled:active:scale-100"
            >
              {loading ? "Envoi en cours..." : "📤 Envoyer le code SMS"}
            </button>
          </form>
        </div>

        {/* Colonne de Droite : Affichage JSON de la réponse */}
        <div className="flex flex-col bg-[#1e1e2e] rounded-xl overflow-hidden shadow-inner border border-gray-800">
          <div className="flex items-center justify-between px-4 py-3 bg-[#181825] border-b border-[#313244]">
            <h3 className="font-mono text-sm font-bold text-[#cdd6f4]">Response Terminal</h3>
            {response && (
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  response.status === 200
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                Status: {response.status || "Error"}
              </span>
            )}
          </div>
          <div className="flex-1 p-4 overflow-y-auto w-full min-h-[300px] relative group">
            {!response ? (
              <div className="h-full flex flex-col items-center justify-center text-[#585b70] font-mono text-sm gap-2">
                <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 9l3 3-3 3m5 0h3M4 15h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>
                <span>En attente de requête...</span>
              </div>
            ) : (
              <pre className="text-sm font-mono text-[#a6e3a1] break-all whitespace-pre-wrap leading-relaxed">
                {JSON.stringify(response.data || response, null, 2)}
              </pre>
            )}
          </div>
        </div>
      </div>

      {/* Le composant Simulateur de Téléphone (Affiché Fluidemment à Droite sur grands écrans ou en-dessous) */}
      <div className="bg-gray-50 flex items-center justify-center shrink-0">
         <PhoneSimulator />
      </div>

    </div>
  );
}
