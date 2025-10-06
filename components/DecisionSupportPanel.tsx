'use client'

export default function DecisionSupportPanel() {
  const bloomDecisions = [
    {
      title: 'Pollinator Conservation',
      detail: 'Active bloom detection enables targeted habitat protection for bees and butterflies.',
      decisions: 'Deploy conservation teams, establish bloom corridors, schedule pesticide restrictions.',
      priority: 'High'
    },
    {
      title: 'Agricultural Optimization',
      detail: 'Bloom forecasts predict optimal planting windows and harvest timing.',
      decisions: 'Time crop planting, schedule labor, optimize irrigation during peak bloom periods.',
      priority: 'Medium'
    },
    {
      title: 'Invasive Species Control',
      detail: 'Monitor bloom anomalies to detect invasive species expansion.',
      decisions: 'Target eradication efforts, protect native blooms, implement quarantine zones.',
      priority: 'High'
    },
    {
      title: 'Climate Change Adaptation',
      detail: 'Track bloom timing shifts as indicators of climate change impacts.',
      decisions: 'Adjust conservation strategies, relocate species, update phenology models.',
      priority: 'Medium'
    }
  ]

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Bloom Conservation Actions</h3>
        <span className="text-xs text-white/60">NASA-informed decisions</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {bloomDecisions.map((item) => (
          <div key={item.title} className="border border-white/10 rounded-lg p-3 hover:border-green-500/30 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="text-white/90 text-sm font-medium">{item.title}</div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                item.priority === 'High' ? 'bg-red-500/20 text-red-300' : 'bg-yellow-500/20 text-yellow-300'
              }`}>
                {item.priority}
              </span>
            </div>
            <div className="text-white/70 text-xs mb-2">{item.detail}</div>
            <div className="text-white/60 text-xs"><span className="text-green-300">Actions: </span>{item.decisions}</div>
          </div>
        ))}
      </div>
    </div>
  )
}


