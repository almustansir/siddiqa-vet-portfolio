import Section from "../Section";

export default function Services() {
  return (
    <Section id="services" title="Services">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border p-6">Service Placeholder 1</div>

        <div className="rounded-lg border p-6">Service Placeholder 2</div>

        <div className="rounded-lg border p-6">Service Placeholder 3</div>
      </div>
    </Section>
  );
}
