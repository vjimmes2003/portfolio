import { profile, isPending } from "../../data/profile";

export default function ProfileLinks({ email = false }) {
  return (
    <div className="pv-actions">
      <a className="pv-button pv-outline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      <a className="pv-button pv-outline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      {isPending(profile.cv) ? <span className="pv-pending">CV: {profile.cv}</span> : <a className="pv-button" href={profile.cv} download>Descargar CV</a>}
      {email && (isPending(profile.email) ? <span className="pv-pending">Email: {profile.email}</span> : <a className="pv-button" href={`mailto:${profile.email}`}>Correo electrónico</a>)}
    </div>
  );
}
