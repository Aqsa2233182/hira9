export default function Contact() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-indigo-600 mb-4">Contact</h1>
      <p className="text-lg text-gray-700">
        Email us at{" "}
        <a
          href="mailto:info@example.com"
          className="text-indigo-500 underline hover:text-indigo-700"
        >
          info@example.com
        </a>
      </p>
    </div>
  );
}
