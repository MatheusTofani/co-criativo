import Container from "@/components/container";
import navs from "@/data/nav";

const Header = () => {
    return (
         <header className="h-[80px] shadow">
            <Container className={"flex justify-between items-center h-full"}>
            <h1>Logo</h1>
            <nav>
                <ul className="flex items-center gap-8">
                    {navs.map((nav, index) => (
                        <li key={index}>
                            <a href={nav.href}>{nav.name}</a>
                        </li>
                    ))}
                </ul>
            </nav>
            </Container>
         </header>
    )
}

export default Header;