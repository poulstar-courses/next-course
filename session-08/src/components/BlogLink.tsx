import Link from "next/link";
import Container from "./Container";

// session 7
export default function BlogLink() {
  return (
    <div>
      <Container>
        <section className="mt-30 md:mt-50">
          <h2 className="text-3xl font-bold text-center">Latest Articles</h2>
          <div className="border border-slate-800 p-4 md:py-5 rounded-xl mt-10 md:mt-15">
            <p className="text-sm md:text-lg text-secondary leading-7 md:leading-9 mb-7">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
              recusandae aspernatur voluptates natus? Expedita, consequuntur
              earum cum ratione sit quos saepe optio officia ipsam quae hic
              dolores repellendus architecto eius soluta magni illum incidunt
              dolore deserunt facere molestiae corporis nobis. Alias libero
              minus vitae iure. Ducimus ex eos consequatur ipsa doloremque
              blanditiis similique in ipsam iusto accusamus. Qui deserunt
              possimus mollitia obcaecati tempore, at, quis temporibus omnis
              sapiente sit rerum ad inventore in suscipit debitis cum voluptates
              voluptatem dolorum beatae voluptate, vitae et? Beatae, adipisci
              consequuntur consectetur consequatur cupiditate atque cumque nobis
              alias asperiores error laudantium aut dolorum assumenda qui?
            </p>

            <Link
              className="text-sm md:text-base text-primary hover:underline"
              href="/blogs"
            >
              View all articles &rarr;
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
// end of session 7
