import { Mail, Phone } from "lucide-react";

const contactDetails = [
  {
    label: "Phone",
    value: "+8801715050023",
    href: "tel:+8801715050023",
    Icon: Phone,
  },
  {
    label: "Email",
    value: "apurbo810@gmail.com",
    href: "mailto:apurbo810@gmail.com",
    Icon: Mail,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-base-100 px-4 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-amber-400">
            GET IN TOUCH
          </p>
          <h2 className="text-4xl font-black text-white md:text-5xl">
            Contact Me
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Have a project in mind or want to connect? Feel free to reach out.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {contactDetails.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              className="group flex items-center gap-5 rounded-2xl border border-amber-500/20 bg-base-200/70 p-6 transition hover:-translate-y-1 hover:border-amber-400/60"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500/20">
                <Icon size={26} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-white/60">{label}</span>
                <span className="mt-1 block break-all font-semibold text-white">
                  {value}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
