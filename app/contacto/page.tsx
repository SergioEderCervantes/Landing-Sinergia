import ContactForm from "../components/ContactForm";

export default function Contacto() {
  return (
    <main className="flex-1 text-lavender-web flex flex-col pt-20">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-2xl">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
