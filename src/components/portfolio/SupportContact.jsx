import { profile } from "../../data/profile";

const message = "Hola, necesito ayuda con mi ordenador";

function internationalPhone(value) {
  const clean = value.replace(/[\s()-]/g, "");
  return /^\+[1-9]\d{7,14}$/.test(clean) ? clean : null;
}

export default function SupportContact() {
  const whatsapp = internationalPhone(profile.whatsapp);
  const phone = internationalPhone(profile.phone);
  return (
    <div className="pv-actions pv-contact">
      {whatsapp ? <a className="pv-button" href={`https://wa.me/${whatsapp.slice(1)}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">WhatsApp · {profile.whatsapp}</a>
        : <span className="pv-pending">WhatsApp · [WHATSAPP]</span>}
      {phone ? <a className="pv-button pv-outline" href={`tel:${phone}`}>Llamadas · {profile.phone}</a>
        : <span className="pv-pending">Llamadas · [LLAMADAS]</span>}
    </div>
  );
}
