import { MessageCircle, Phone } from "lucide-react";
import { profile } from "../../data/profile";

const message = "Hola, necesito ayuda con mi ordenador";

function internationalPhone(value) {
  const clean = String(value ?? "").replace(/[\s()-]/g, "");
  return /^\+[1-9]\d{7,14}$/.test(clean) ? clean : null;
}

export default function SupportContact() {
  const whatsapp = internationalPhone(profile.whatsapp);
  const phone = internationalPhone(profile.phone);
  return (
    <div className="pv-actions pv-contact">
      {whatsapp ? <a className="pv-button pv-whatsapp" href={`https://wa.me/${whatsapp.slice(1)}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><MessageCircle size={23} aria-hidden="true" /><span>WhatsApp <small>{profile.whatsapp}</small></span></a>
        : <span className="pv-pending">WhatsApp pendiente</span>}
      {phone ? <a className="pv-button pv-outline" href={`tel:${phone}`}><Phone size={21} aria-hidden="true" /><span>Llamadas <small>{profile.phone}</small></span></a>
        : <span className="pv-pending">Llamadas pendientes</span>}
    </div>
  );
}
