import Link from "next/link";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-24">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About MLDataSci</h1>
      <p className="mt-5 max-w-2xl text-base leading-7">MLDataSci brings together information about machine learning datasets, data science projects, and ways to compare approaches.</p>
      <Link className="mt-7 inline-flex font-semibold underline underline-offset-4" href="/contact">
        Contact MLDataSci
      </Link>
    </main>
  );
}
