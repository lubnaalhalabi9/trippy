import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar/NavBar"
import Footer from "../components/Footer/Footer"
import type { FooterColumn, FooterSocial, NavItem } from "../interfaces"
import { FaHouseUser, FaInfoCircle, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa"
import { FaBehance } from "react-icons/fa"
import { PiToolboxBold } from "react-icons/pi"
import { RiContactsBook3Fill } from "react-icons/ri"

const Root = () => {
    const navItems: Array<NavItem> = [
        { icon: <FaHouseUser />, content: "Home", path: "/" },
        { icon: <FaInfoCircle />, content: "About", path: "/about" },
        { icon: <PiToolboxBold />, content: "Services", path: "/services" },
        { icon: <RiContactsBook3Fill />, content: "Contact", path: "/contact" },
    ]

    const footerSocials: FooterSocial[] = [
        { icon: <FaFacebookF />, path: "#" },
        { icon: <FaInstagram />, path: "#" },
        { icon: <FaBehance />, path: "#" },
        { icon: <FaTwitter />, path: "#" },
    ]

    const footerColumns: FooterColumn[] = [
        {
            title: "Project",
            links: [
                { label: "Changelog", path: "#" },
                { label: "Status", path: "#" },
                { label: "License", path: "#" },
                { label: "All Versions", path: "#" },
            ],
        },
        {
            title: "Community",
            links: [
                { label: "GitHub", path: "#" },
                { label: "Issues", path: "#" },
                { label: "Project", path: "#" },
                { label: "Twitter", path: "#" },
            ],
        },
        {
            title: "Help",
            links: [
                { label: "Support", path: "#" },
                { label: "Troubleshooting", path: "#" },
                { label: "Contact us", path: "/contact" },
            ],
        },
        {
            title: "Others",
            links: [
                { label: "Terms of Service", path: "#" },
                { label: "Privacy Policy", path: "#" },
                { label: "License", path: "#" },
            ],
        },
    ]

    return (
        <>
            <NavBar
                logo="Trippy"
                items={navItems}
                btn={{ path: "/signup", content: "Sign Up" }}
            />
            <Outlet />
            <Footer
                logo="Trippy"
                tagline="Choose your favourite destination."
                socials={footerSocials}
                columns={footerColumns}
            />
        </>
    )
}

export default Root
