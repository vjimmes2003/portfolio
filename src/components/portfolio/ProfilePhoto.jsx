import { profile, isPending } from "../../data/profile";

export default function ProfilePhoto() {
  return isPending(profile.photo)
    ? <div className="pv-photo pv-placeholder" aria-label="Fotografía personal pendiente">{profile.photo}</div>
    : <img className="pv-photo" src={profile.photo} alt={profile.name} width="320" height="320" />;
}
