'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Play, RotateCcw, Copy, Check } from 'lucide-react'
import { useState } from 'react'

export function InteractiveCode() {
  const [output, setOutput] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [copied, setCopied] = useState(false)

  const code = `function greet(name) {
  console.log('Hello, ' + name + '!');
  return '👋 Welcome to my portfolio';
}

greet('Visitor');`

  const runCode = () => {
    setIsRunning(true)
    setOutput([])
    
    const messages = [
      '> Compiling code...',
      '> Running function...',
      "> Hello, Visitor!",
      '> 👋 Welcome to my portfolio',
      '> ✓ Execution completed successfully!'
    ]

    messages.forEach((msg, i) => {
      setTimeout(() => {
        setOutput(prev => [...prev, msg])
        if (i === messages.length - 1) {
          setIsRunning(false)
        }
      }, i * 600)
    })
  }

  const reset = () => {
    setOutput([])
    setIsRunning(false)
  }

  const copyCode = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="overflow-hidden border-accent/20">
        {/* Editor Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <Badge variant="outline" className="ml-2 font-mono text-xs">
              greet.js
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={copyCode}
            className="h-7 gap-1.5"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Copy
              </>
            )}
          </Button>
        </div>

        {/* Code Editor */}
        <div className="p-4 bg-card font-mono text-sm">
          <pre className="text-foreground/90">
            <code>
              {code.split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="text-muted-foreground mr-4 select-none w-6 text-right">
                    {i + 1}
                  </span>
                  <span className="flex-1">
                    {line.includes('function') && (
                      <span className="text-purple-400">function </span>
                    )}
                    {line.includes('greet') && !line.includes('function') && (
                      <span className="text-blue-400">greet</span>
                    )}
                    {line.includes('console.log') && (
                      <span className="text-yellow-400">console.log</span>
                    )}
                    {line.includes('return') && (
                      <span className="text-pink-400">return </span>
                    )}
                    {line.match(/'[^']*'/g)?.map((str, j) => (
                      <span key={j} className="text-green-400">{str}</span>
                    ))}
                    {!line.includes('function') && 
                     !line.includes('console') && 
                     !line.includes('return') &&
                     !line.match(/'[^']*'/g) && 
                     line}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-2 px-4 py-3 bg-muted/50 border-t border-border">
          <Button
            onClick={runCode}
            disabled={isRunning}
            size="sm"
            className="gap-2"
          >
            <Play className="h-3 w-3" />
            {isRunning ? 'Running...' : 'Run Code'}
          </Button>
          <Button
            onClick={reset}
            disabled={output.length === 0}
            size="sm"
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </Button>
        </div>

        {/* Output Console */}
        {output.length > 0 && (
          <div className="px-4 py-3 bg-black/40 border-t border-accent/20">
            <div className="font-mono text-xs space-y-1">
              {output.map((line, i) => (
                <div
                  key={i}
                  className={`animate-in fade-in slide-in-from-left-2 duration-300 ${
                    line.includes('✓') 
                      ? 'text-green-400' 
                      : line.includes('Hello') || line.includes('👋')
                      ? 'text-cyan-400'
                      : 'text-muted-foreground'
                  }`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
