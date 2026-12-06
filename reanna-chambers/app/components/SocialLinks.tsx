import Link from "next/link"

const socialLinks = [
    { label: "Instagram", href: "https://instagram.com/reannasea", icon: "icon-instagram", text: "@reannasea" },
    { label: "Email", href: "mailto:reannachambers@gmail.com", icon: "icon-email", text: "reannachambers@gmail.com" },
    { label: "YouTube", href: "https://www.youtube.com/@reannasea", icon: "icon-youtube", text: "@reannasea" },
];

interface SocialLinksProps {
    // true = just the linked icons in a row; false (default) = icon + username, stacked
    iconOnly?: boolean;
    // "white" (default) or "black" (white flipped with filter: invert)
    color?: "white" | "black";
}

export default function SocialLinks({ iconOnly = false, color = "white" }: SocialLinksProps){
    const colorFilter = color === "black" ? { filter: 'invert(1)' } : {};

    if (iconOnly) {
        return(
            <div className="flex-center-start no-flex-grow" style={{ gap: '15px', ...colorFilter }}>
                {socialLinks.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                        className="no-flex-grow no-link-styling"
                        aria-label={link.label}
                        title={link.label}
                    >
                        <span className={`${link.icon} social-icon white-text-glow`}></span>
                    </Link>
                ))}
            </div>
        )
    }

    return(
        <div className="flex-start-start flex-column no-flex-grow" style={colorFilter}>
            {socialLinks.map((link, index) => (
                <Link
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    className={`flex-center-start no-flex-grow no-link-styling${index < socialLinks.length - 1 ? " margin-bottom" : ""}`}
                >
                    <span className={`${link.icon} social-icon white-text-glow`}></span>
                    <p className="white-text modern-font s-text white-text-glow">{link.text}</p>
                </Link>
            ))}
        </div>
    )
}
