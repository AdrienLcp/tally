import type React from 'react'

import { dayInWords } from '@/infrastructure/clock'
import { paths } from '@/infrastructure/router/navigation'
import { Button } from '@/presentation/components/button'
import { FileTrigger } from '@/presentation/components/file-trigger'
import { Fold } from '@/presentation/components/fold'
import { ExportIcon, ImportIcon } from '@/presentation/components/icons'
import { Main } from '@/presentation/components/main'
import { PageHead } from '@/presentation/components/page-head'
import { useI18n } from '@/presentation/i18n/i18n-context'
import { useLast } from '@/presentation/use-last'

import { useBackup } from './use-backup'

import './backup-page.sass'

const pickedFile = (files: FileList | null): File | null =>
  files?.item(0) ?? null

/** Everything the app keeps, out to a file and back from one. */
export const BackupPage: React.FC = () => {
  const { locale, translate } = useI18n()
  const backup = useBackup()
  const { restore } = backup
  // Kept while their block folds away.
  const shownDay = useLast(
    restore.status === 'confirming' ? restore.backup.savedAt : null
  )
  const shownRefusal = useLast(
    restore.status === 'refused' ? restore.reason : null
  )

  return (
    <Main className='backup-page'>
      <title>{`${translate('backup.title')} — ${translate('app.name')}`}</title>
      <PageHead backHref={paths.hub} title={translate('backup.title')} />
      <div className='backup-actions'>
        <Button onPress={backup.exportBackup} variant='pill'>
          <ExportIcon aria-hidden='true' />
          {translate('backup.export')}
        </Button>
        <FileTrigger
          acceptedFileTypes={['application/json', '.json']}
          onSelect={(files) => {
            const file = pickedFile(files)

            if (file !== null) {
              void backup.pickFile(file)
            }
          }}
        >
          <Button variant='pill'>
            <ImportIcon aria-hidden='true' />
            {translate('backup.import')}
          </Button>
        </FileTrigger>
      </div>
      <div aria-live='polite'>
        <Fold isOpen={restore.status === 'confirming'}>
          <div className='restore-confirm'>
            <p>
              {translate('backup.replace', {
                day: dayInWords({ isoDay: shownDay ?? '', locale })
              })}
            </p>
            <div className='backup-actions'>
              <Button onPress={backup.confirmRestore} variant='primary'>
                {translate('backup.confirm')}
              </Button>
              <Button onPress={backup.cancelRestore} variant='pill'>
                {translate('backup.cancel')}
              </Button>
            </div>
          </div>
        </Fold>
        <Fold isOpen={restore.status === 'refused'}>
          <p className='restore-refused'>
            {shownRefusal !== null && translate(shownRefusal)}
          </p>
        </Fold>
      </div>
    </Main>
  )
}
