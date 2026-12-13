import { ConfirmModal, showModal } from '@decky/ui'
import { PythonInterop } from './PythonInterop'
import { SteamController } from './SteamController'
import { LogController } from './LogController'
import { TabMasterManager } from '@state'
import { getCurrentUserId, trans_string as t } from '@utils'
import { DestructiveModal } from '../../components/generic/DestructiveModal'
import { Unregisterer } from '@types'

function showMigrationModal(okCallback: () => Promise<void>, cancelCallback: () => Promise<void>) {
    showModal(
        <ConfirmModal
            strOKButtonText={t('LABEL_TRANSFER_LEGACY_SETTINGS', "Transfer")}
            onOK={okCallback}
            strCancelButtonText={t('LABEL_DISCARD_LEGACY_SETTINGS', "Discard")}
            onCancel={async () => {
                showDiscardConfirm(cancelCallback, async () => showMigrationModal(okCallback, cancelCallback))
            }}
            strTitle={t('TITLE_LEGACY_SETTINGS_FOUND', "TabMaster: Legacy Settings Found")}
        >
            {t('MESSAGE_TRANSFER_LEGACY_SETTINGS', "TabMaster now saves settings and tabs for each user of the device. Would you like to transfer this device's previous settings to your account?")}
        </ConfirmModal>
    )
}

function showDiscardConfirm(okCallback: () => Promise<void>, onCancel: () => Promise<void>) {
    showModal(
        <DestructiveModal
            strOKButtonText={t('LABEL_CONFIRM_LEGACY_DISCARD', 'Confirm')}
            onOK={okCallback}
            strCancelButtonText={t('Button_Back', 'Back', true)}
            onCancel={onCancel}
            strTitle={t('TITLE_CONFIRM_DISCARD_LEGACY_SETTINGS', "Are You Sure?")}
        >
            {t('MESSAGE_CONFIRM_DISCARD_LEGACY_SETTINGS', "Are you sure you want to discard the previous settings? This can't be undone.")}
        </DestructiveModal>
    )
}

/**
 * Main controller class for the plugin.
 */
export class PluginController {
    private static tabMasterManager: TabMasterManager

    private static steamController: SteamController

    private static onWakeSub: Unregisterer
    static isDismounted: boolean

    /**
     * Sets the plugin's serverAPI.
     */
    static setup(tabMasterManager: TabMasterManager): void {
        this.tabMasterManager = tabMasterManager
        this.steamController = new SteamController()
    }

    /**
     * Sets the plugin to initialize once the user logs in.
     * @returns The unregister function for the login hook.
     */
    static initOnLogin(onMount: () => Promise<void>): Unregisterer {
        return this.steamController.registerForAuthStateChange(
            async username => {
                LogController.log(`User logged in. [DEBUG] username: ${username}.`)
                if (await this.steamController.waitForServicesToInitialize()) {
                    await PluginController.init()
                    onMount()
                } else {
                    PythonInterop.toast(t('TITLE_ERROR', 'Error'), t('MESSAGE_INITIALIZATION_FAILED', "Failed to initialize, try restarting."))
                }
            },
            async username => {
                LogController.log(`User logged out. [DEBUG] username: ${username}.`)
            },
            true,
            true
        )
    }

    /**
     * Initializes the Plugin.
     */
    static async init(): Promise<void> {
        LogController.log('PluginController initialized.')

        this.onWakeSub = this.steamController.registerForOnResumeFromSuspend(this.onWakeFromSleep.bind(this))

        // @ts-ignore
        return new Promise(async (resolve, reject) => {
            const hadLegacySettings = await PythonInterop.setActiveSteamId(getCurrentUserId())

            if (hadLegacySettings instanceof Error) {
                LogController.raiseError(
                    'TabMaster encountered a problem during initialization process.',
                    `PythonInterop.setActiveSteamId returned error: "${hadLegacySettings.message}"`
                )
                resolve()
                return
            }
            LogController.log(hadLegacySettings ? 'Detected Legacy Settings.' : 'No Legacy Settings found.')

            if (hadLegacySettings) {
                showMigrationModal(
                    async () => {
                        LogController.log('Transfering Legacy Settings...')
                        await PythonInterop.migrateLegacySettings()
                        resolve()
                    },
                    async () => {
                        LogController.log('Removing Legacy Settings...')
                        await PythonInterop.removeLegacySettings()
                        resolve()
                    }
                )
            } else {
                resolve()
            }
        })
    }

    /**
     * Get the ids of all the users friends who own a game.
     * @param appid The id of the game.
     * @return The list of friends.
     */
    static getFriendsWhoOwn(appid: number): number[] {
        return this.tabMasterManager.getFriendsWhoOwn(appid)
    }

    /**
     * Function to run when resuming from sleep.
     */
    static onWakeFromSleep() {
        this.tabMasterManager.buildTimeBasedFilterTabs()
    }

    /**
     * Function to run when the plugin dismounts.
     */
    static dismount(): void {
        PythonInterop.dismount()
        if (this.onWakeSub) this.onWakeSub.unregister()

        this.tabMasterManager.disposeReactions()

        LogController.log('PluginController dismounted.')
    }
}
