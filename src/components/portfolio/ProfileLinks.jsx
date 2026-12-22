import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile, isPending } from "../../data/profile";

export default function ProfileLinks({ email = false }) {
  return (
    <div className="pv-actions pv-profile-links">
      <a className="pv-button pv-outline" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a>
      <a className="pv-button pv-outline" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
      {isPending(profile.cv) ? <span className="pv-pending">CV pendiente</span> : <a className="pv-button pv-outline" href={profile.cv} download><Download size={17} aria-hidden="true" /> Descargar CV</a>}
      {email && (isPending(profile.email) ? <span className="pv-pending">Correo pendiente</span> : <a className="pv-button" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Correo electrónico</a>)}
    </div>
  );
}
