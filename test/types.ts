import { prepareOperation, type operations } from '@llvik/api-core'
const path: operations['deviceDetail']['parameters']['path'] = {
  organization_id: 'org',
  device_id: 'device',
}
prepareOperation('deviceDetail', { path })
prepareOperation('listDevices', {})
// @ts-expect-error A device lookup needs a device ID.
prepareOperation('deviceDetail', { path: { organization_id: 'org' } })
// @ts-expect-error Webhook events are not callable paths.
prepareOperation('onDeviceEnrolled', {})
