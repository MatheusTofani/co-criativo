const { default: Container } = require("@/components/container")

const About = () => {
    return (
        <section className="py-10">
            <Container>
                <article className="flex flex-col gap-3 items-center">
                    <h1>
                        Co-Criativo
                    </h1>
                    <p>
                        8 marcas em uma só loja, o co-criativo é uma loja colaborativa e oferece moda, elegancia e conforto.
                    </p>
                </article>
            </Container>
        </section>
    )
}

export default About;