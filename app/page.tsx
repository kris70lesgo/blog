import { Projects } from 'app/components/projects'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        My Portfolio
      </h1>
      <p className="mb-4">
        {`I'm Agastya Khati, a computer science student working at the intersection of artificial intelligence, systems engineering, and AI policy. My work focuses on building and analyzing high-impact AI systems while thinking carefully about how these technologies can be governed in practice.`}
      </p>
      <p className="mb-4">
        {`I've built machine learning pipelines for real-world prediction problems, developed agentic AI systems, and experimented with biologically inspired neural architectures. Alongside this technical work, I write policy analysis on frontier AI governance particularly compute monitoring, export controls, and enforcement feasibility with an emphasis on mechanisms that governments could realistically implement.`}
      </p>
      <p className="mb-4">
        {`I'm interested in problems where abstract policy ideas meet operational constraints: how AI systems are trained, where compute concentrates, what can be monitored, and what tradeoffs policymakers actually face.`}
      </p>
      <div className="my-8">
        <h2 className="mb-4 text-xl font-semibold tracking-tighter">Projects</h2>
        <Projects />
      </div>
      <div className="my-8">
        <h2 className="mb-4 text-xl font-semibold tracking-tighter">Blog</h2>
        <a
          className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-neutral-400 transition-all"
          href="https://medium.com/@krishk7/auditable-compute-monitoring-frontier-training-runs-without-access-to-model-weights-cee8298db92f"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
          </svg>
          <span className="tracking-tight">Auditable Compute: Monitoring Frontier Training Runs Without Access to Model Weights</span>
        </a>
      </div>
    </section>
  )
}
