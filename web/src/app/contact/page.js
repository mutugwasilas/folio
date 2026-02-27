export default function Contact() {
    return (
        <main className="pt-24 px-10">
            <h1 className="text-4xl font-bold font-ovo">Get In Touch</h1>
            <p className="mt-4 font-outfit max-w-2xl text-gray-600 mb-8">
                Have a project in mind? Reach out and let's build something together.
            </p>
            <form className="max-w-xl flex flex-col gap-4">
                <input type="text" placeholder="Name" className="p-3 border rounded-lg font-outfit" />
                <input type="email" placeholder="Email" className="p-3 border rounded-lg font-outfit" />
                <textarea placeholder="Your Message" rows="5" className="p-3 border rounded-lg font-outfit"></textarea>
                <button type="submit" className="bg-black text-white py-3 rounded-lg font-outfit hover:bg-gray-800 transition">Send Message</button>
            </form>
        </main>
    );
}
