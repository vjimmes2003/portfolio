import { profile, isPending } from "../../data/profile";

export default function ProfilePhoto() {
  return isPending(profile.photo)
    ? <div className="pv-photo pv-capture-empty">Fotografía pendiente</div>
    : <img className="pv-photo" src={profile.photo} alt={`Retrato de ${profile.name}`}
        width="427" height="640" decoding="async" />;
}
