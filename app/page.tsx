export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <header className="space-y-4">
          <h1 style={{ fontSize: 'var(--font-size-xl)' }} className="font-bold">
            ExpenAI Design System
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-base)' }}>
            Component showcase using OpenAI-inspired design tokens
          </p>
        </header>

        {/* Typography Section */}
        <section className="space-y-4">
          <h2 style={{ fontSize: 'var(--font-size-lg)' }} className="font-semibold">
            Typography
          </h2>
          <div
            className="p-6 space-y-3"
            style={{
              background: 'var(--surface-panel)',
              borderRadius: 'var(--radius-lg)',
              border: 'var(--border-width) solid var(--border-color)'
            }}
          >
            <p style={{ fontSize: 'var(--font-size-xl)' }}>Extra Large Text</p>
            <p style={{ fontSize: 'var(--font-size-lg)' }}>Large Text</p>
            <p style={{ fontSize: 'var(--font-size-base)' }}>Base Text</p>
            <p style={{ fontSize: 'var(--font-size-sm)' }}>Small Text</p>
            <p style={{ fontSize: 'var(--font-size-xs)' }}>Extra Small Text</p>
            <p style={{ color: 'var(--text-secondary)' }}>Secondary Text Color</p>
            <p style={{ color: 'var(--text-accent)' }}>Accent Text Color</p>
          </div>
        </section>

        {/* Buttons Section */}
        <section className="space-y-4">
          <h2 style={{ fontSize: 'var(--font-size-lg)' }} className="font-semibold">
            Buttons
          </h2>
          <div
            className="p-6 flex flex-wrap gap-4"
            style={{
              background: 'var(--surface-panel)',
              borderRadius: 'var(--radius-lg)',
              border: 'var(--border-width) solid var(--border-color)'
            }}
          >
            <button
              className="px-4 py-2 font-medium transition-all"
              style={{
                background: 'var(--color-accent-blue-2)',
                color: 'var(--color-white)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--font-size-sm)'
              }}
            >
              Primary Button
            </button>

            <button
              className="px-4 py-2 font-medium transition-all"
              style={{
                background: 'var(--surface-elevated)',
                color: 'var(--text-primary)',
                borderRadius: 'var(--radius-md)',
                border: 'var(--border-width) solid var(--border-color)',
                fontSize: 'var(--font-size-sm)'
              }}
            >
              Secondary Button
            </button>

            <button
              className="px-4 py-2 font-medium transition-all"
              style={{
                background: 'var(--color-accent-green)',
                color: 'var(--color-black)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--font-size-sm)'
              }}
            >
              Success Button
            </button>

            <button
              className="px-4 py-2 font-medium transition-all"
              style={{
                background: 'var(--color-accent-red)',
                color: 'var(--color-white)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--font-size-sm)'
              }}
            >
              Danger Button
            </button>
          </div>
        </section>

        {/* Cards Section */}
        <section className="space-y-4">
          <h2 style={{ fontSize: 'var(--font-size-lg)' }} className="font-semibold">
            Cards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className="p-6 space-y-3"
              style={{
                background: 'var(--surface-panel)',
                borderRadius: 'var(--radius-lg)',
                border: 'var(--border-width) solid var(--border-color)',
                boxShadow: 'var(--shadow-level1)'
              }}
            >
              <h3 style={{ fontSize: 'var(--font-size-lg)' }} className="font-semibold">
                Card Title
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                This is a simple card component with panel background and subtle shadow.
              </p>
              <button
                className="px-3 py-1.5 font-medium transition-all"
                style={{
                  background: 'var(--color-accent-blue-2)',
                  color: 'var(--color-white)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 'var(--font-size-sm)'
                }}
              >
                Learn More
              </button>
            </div>

            <div
              className="p-6 space-y-3"
              style={{
                background: 'var(--surface-elevated)',
                borderRadius: 'var(--radius-lg)',
                border: 'var(--border-width) solid var(--border-color)',
                boxShadow: 'var(--shadow-level2)'
              }}
            >
              <h3 style={{ fontSize: 'var(--font-size-lg)' }} className="font-semibold">
                Elevated Card
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                This card uses elevated background and stronger shadow for emphasis.
              </p>
              <button
                className="px-3 py-1.5 font-medium transition-all"
                style={{
                  background: 'var(--color-accent-green)',
                  color: 'var(--color-black)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 'var(--font-size-sm)'
                }}
              >
                Get Started
              </button>
            </div>

            <div
              className="p-6 space-y-3"
              style={{
                background: 'var(--surface-panel)',
                borderRadius: 'var(--radius-lg)',
                border: 'var(--border-width) solid var(--color-accent-blue-2)'
              }}
            >
              <h3 style={{ fontSize: 'var(--font-size-lg)' }} className="font-semibold">
                Featured Card
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                Card with accent border to highlight important content.
              </p>
              <button
                className="px-3 py-1.5 font-medium transition-all"
                style={{
                  background: 'transparent',
                  color: 'var(--color-accent-blue-2)',
                  borderRadius: 'var(--radius-sm)',
                  border: 'var(--border-width) solid var(--color-accent-blue-2)',
                  fontSize: 'var(--font-size-sm)'
                }}
              >
                Explore
              </button>
            </div>
          </div>
        </section>

        {/* Color Palette */}
        <section className="space-y-4">
          <h2 style={{ fontSize: 'var(--font-size-lg)' }} className="font-semibold">
            Color Palette
          </h2>
          <div
            className="p-6 space-y-6"
            style={{
              background: 'var(--surface-panel)',
              borderRadius: 'var(--radius-lg)',
              border: 'var(--border-width) solid var(--border-color)'
            }}
          >
            <div>
              <p className="mb-2" style={{ fontSize: 'var(--font-size-sm)' }}>Grays</p>
              <div className="flex gap-2">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                  <div
                    key={shade}
                    className="w-12 h-12"
                    style={{
                      background: `var(--color-gray-${shade})`,
                      borderRadius: 'var(--radius-sm)'
                    }}
                    title={`gray-${shade}`}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2" style={{ fontSize: 'var(--font-size-sm)' }}>Accents</p>
              <div className="flex gap-2">
                <div
                  className="w-12 h-12"
                  style={{
                    background: 'var(--color-accent-blue-1)',
                    borderRadius: 'var(--radius-sm)'
                  }}
                  title="blue-1"
                />
                <div
                  className="w-12 h-12"
                  style={{
                    background: 'var(--color-accent-blue-2)',
                    borderRadius: 'var(--radius-sm)'
                  }}
                  title="blue-2"
                />
                <div
                  className="w-12 h-12"
                  style={{
                    background: 'var(--color-accent-blue-3)',
                    borderRadius: 'var(--radius-sm)'
                  }}
                  title="blue-3"
                />
                <div
                  className="w-12 h-12"
                  style={{
                    background: 'var(--color-accent-green)',
                    borderRadius: 'var(--radius-sm)'
                  }}
                  title="green"
                />
                <div
                  className="w-12 h-12"
                  style={{
                    background: 'var(--color-accent-yellow)',
                    borderRadius: 'var(--radius-sm)'
                  }}
                  title="yellow"
                />
                <div
                  className="w-12 h-12"
                  style={{
                    background: 'var(--color-accent-red)',
                    borderRadius: 'var(--radius-sm)'
                  }}
                  title="red"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
