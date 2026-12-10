export default function useLowPower() {
  if (typeof window === 'undefined') return false

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const touchDevice = window.matchMedia('(pointer: coarse)').matches
  const device = typeof navigator === 'undefined' ? undefined : navigator
  const connection = device?.connection
  const saveData = connection?.saveData
  const weak = device?.hardwareConcurrency && device.hardwareConcurrency <= 4
  const lowMem = device?.deviceMemory && device.deviceMemory <= 4

  return Boolean(reduce || touchDevice || saveData || weak || lowMem)
}
