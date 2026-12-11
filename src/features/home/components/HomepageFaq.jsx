import { Link } from "react-router-dom";
import "../styles/HomepageFaq.css";

const answers = [
    {
        question: "What products can I find at The Fresh Dairy Delight?",
        answer: "Our main product range includes milk, buffalo milk, cheese, curd, ice cream and cakes, alongside paneer, yogurt, kulfi, rabri and other dairy desserts. Browse the shop to see current listings.",
    },
    {
        question: "How can I check a product’s price and availability?",
        answer: "Check the product listing for its current details and listed price. Availability can change, so contact our team to confirm before ordering.",
    },
    {
        question: "How can I ask about dairy products or desserts?",
        answer: "Call or WhatsApp our team using the contact details on this page. We can help with questions about milk, cheese, curd, ice cream, cakes and other listed products.",
    },
];

export default function HomepageFaq() {
    return (
        <section className="homepage-faq" aria-labelledby="homepage-faq-title">
            <p className="homepage-faq__eyebrow">PRODUCT QUESTIONS</p>
            <h2 id="homepage-faq-title">Dairy and dessert questions</h2>
            <div className="homepage-faq__list">
                {answers.map(({ question, answer }) => (
                    <details className="homepage-faq__item" key={question}>
                        <summary>{question}</summary>
                        <p>{answer}</p>
                    </details>
                ))}
            </div>
            <Link className="homepage-faq__link" to="/shop">Browse the shop</Link>
        </section>
    );
}
