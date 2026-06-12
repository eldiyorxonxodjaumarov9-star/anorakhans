"use client";

import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Heart,
  Mail,
  MessageCircle,
  Phone,
  PhoneCall,
} from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/data";
import { formatUzPhone, phoneToTel } from "@/lib/formatPhone";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { RippleButton } from "@/components/ui/RippleButton";

export function Contact() {
  const { copied, copy } = useCopyToClipboard();
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(
    null,
  );

  const formattedPhone = formatUzPhone(profile.phone);
  const telLink = phoneToTel(profile.phone);

  const handleCopy = async (text: string, field: "phone" | "email") => {
    const success = await copy(text);
    if (success) setCopiedField(field);
    else setCopiedField(null);
  };

  return (
    <section id="contact" className="section-padding pb-28">
      <div className="container-custom">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl font-semibold text-[#831843] sm:text-4xl">
            Bog&apos;lanish <span className="gradient-text">uchun</span>
          </h2>
          <p className="mt-3 text-[#9d6b82]">
            Qo&apos;ng&apos;iroq qiling yoki yozing 💕
          </p>
        </motion.div>

        <motion.div
          className="mx-auto max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-strong overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="rounded-2xl border border-pink-200/60 bg-gradient-to-br from-pink-50 to-purple-50/50 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-pink-100 text-pink-500">
                  <Phone className="h-6 w-6" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wider text-pink-400 uppercase">
                    Telefon raqam
                  </p>
                  <a
                    href={`tel:${telLink}`}
                    className="mt-2 block font-display text-2xl font-semibold tracking-wide text-[#831843] transition-colors hover:text-pink-500 sm:text-3xl"
                  >
                    <span className="text-pink-400">+998</span>{" "}
                    <span className="tabular-nums">
                      {formattedPhone.replace("+998 ", "")}
                    </span>
                  </a>
                  <p className="mt-1 text-xs text-[#b07a94]">
                    O&apos;zbekiston · Mobil
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${telLink}`}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 to-fuchsia-400 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-pink-200/50 transition-all hover:shadow-lg hover:shadow-pink-300/50"
                >
                  <PhoneCall className="h-4 w-4" />
                  Qo&apos;ng&apos;iroq
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, "phone")}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-pink-200 bg-white/80 px-4 py-3 text-sm font-semibold text-[#9d6b82] transition-all hover:border-pink-300 hover:bg-pink-50"
                >
                  {copied && copiedField === "phone" ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span className="text-emerald-600">Nusxalandi</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Nusxalash
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-pink-100" />
              <Heart className="h-4 w-4 fill-pink-200 text-pink-300" />
              <div className="h-px flex-1 bg-pink-100" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <RippleButton
                href={profile.telegramCollab}
                glowColor="lavender"
                className="flex items-center justify-center gap-3 rounded-2xl p-4 hover:scale-[1.02]"
              >
                <MessageCircle className="h-5 w-5 text-purple-500" />
                <span className="font-semibold text-[#831843]">Hamkorlik</span>
              </RippleButton>

              <RippleButton
                glowColor="peach"
                className="flex items-center justify-center gap-3 rounded-2xl p-4 hover:scale-[1.02]"
                onClick={() => handleCopy(profile.email, "email")}
              >
                <Mail className="h-5 w-5 text-rose-500" />
                <span className="font-semibold text-[#831843]">Email</span>
              </RippleButton>
            </div>

            {copied && copiedField === "email" && (
              <motion.p
                className="mt-4 text-center text-xs font-medium text-emerald-600"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Email nusxalandi! ✨
              </motion.p>
            )}
          </div>
        </motion.div>

        <motion.footer
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-wide text-pink-300">
            &copy; {new Date().getFullYear()} {profile.displayName} · @
            {profile.username} 💕
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
