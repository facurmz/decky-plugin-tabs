import * as DeckyUI from '@decky/ui'
import { Unregisterer } from '@types'

interface SleepManager {
    RegisterForNotifyResumeFromSuspend: (cb: () => void) => Unregisterer
}

export function getSleepManager(): SleepManager | undefined {
    const isSleepManager = (candidate: Partial<SleepManager> | undefined) =>
        typeof candidate?.RegisterForNotifyResumeFromSuspend === 'function'

    const manager = typeof DeckyUI.findVar === 'function' ? DeckyUI.findVar(isSleepManager) : undefined
    return manager ?? (typeof DeckyUI.findModuleExport === 'function' ? DeckyUI.findModuleExport(isSleepManager) : undefined)
}
