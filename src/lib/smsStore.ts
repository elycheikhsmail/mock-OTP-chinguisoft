export interface SmsMessage {
  id: string;
  phone: string;
  lang: "ar" | "fr";
  code: string;
  timestamp: string;
  sender: string;
  text: string;
}

// Pour persister les mocks entre les rechargements hot-reload de Next.js
declare global {
  // eslint-disable-next-line no-var
  var smsStore: SmsMessage[] | undefined;
}

const smsStore: SmsMessage[] = globalThis.smsStore || [];

if (process.env.NODE_ENV !== "production") {
  globalThis.smsStore = smsStore;
}

export const getSmsByPhone = (phone: string): SmsMessage[] => {
  return smsStore
    .filter((sms) => sms.phone === phone)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

export const addSms = (sms: Omit<SmsMessage, "id" | "timestamp">) => {
  const newSms: SmsMessage = {
    ...sms,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };
  smsStore.push(newSms);
  return newSms;
};

export const clearSmsForPhone = (phone: string) => {
  const toKeep = smsStore.filter((sms) => sms.phone !== phone);
  smsStore.length = 0;
  smsStore.push(...toKeep);
};
