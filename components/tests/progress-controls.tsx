'use client'

export function ProgressControls({ onRestart, onClear }: { onRestart: () => void; onClear: () => void }) {
  return <div className="progress-controls"><button className="text-button" type="button" onClick={onRestart}>重新开始</button><button className="text-button" type="button" onClick={onClear}>清除本次本地记录</button></div>
}
