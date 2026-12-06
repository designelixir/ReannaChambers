import Link from "next/link";
import SocialLinks from "./SocialLinks";
interface FooterProps {
  dark?: boolean;
}

export default function Footer({ dark = false }: FooterProps) {
  return (
    <footer className={`basic-padding flex-center-center flex-column ${dark ? "dark-section" : ""}`} style={{ marginTop: "2px" }}>
      <div className="flex-center-center margin-bottom">
        <SocialLinks iconOnly color={dark ? "white" : "black"} />
      </div>
      <p style={{fontSize: '14px'}} className={`margin-bottom modern-font ${dark ? "white-text white-text-glow" : "black-text black-text-glow"}`}>Copyright &copy; Reanna Chambers, 2025</p>
      <Link className={`no-link-styling modern-font ${dark ? "white-text white-text-glow" : "black-text black-text-glow"}`} style={{opacity: '0.5', fontSize: '8px'}} href="https://designelixir.studio">
        Made with &hearts; by Design Elixir Studio
      </Link>
    </footer>
  );
}
