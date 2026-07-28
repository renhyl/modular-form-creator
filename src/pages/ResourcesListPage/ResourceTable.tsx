import { ButtonLink } from '../../components/ButtonLink'
import { DangerButton } from '../../components/DangerButton'
import { ModuleProgress } from '../../components/ModuleProgress'
import { StatusBadge } from '../../components/StatusBadge'
import { countCompletedModules } from '../../domain/completeness'
import type { Resource } from '../../domain/resource.types'
import { formatDate } from '../../utils/formatters'
import {
  ActionGroup,
  ActionsCell,
  Cell,
  HeadCell,
  NameCell,
  Row,
  Table,
  TableWrapper,
  VisuallyHidden,
} from './ResourceTable.styles'

interface ResourceTableProps {
  resources: Resource[]
  onDelete(resource: Resource): void
}

export function ResourceTable({ resources, onDelete }: ResourceTableProps) {
  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            <HeadCell scope="col">Name</HeadCell>
            <HeadCell scope="col">Status</HeadCell>
            <HeadCell scope="col">Modules</HeadCell>
            <HeadCell scope="col">Created</HeadCell>
            <HeadCell scope="col">
              <VisuallyHidden>Actions</VisuallyHidden>
            </HeadCell>
          </tr>
        </thead>
        <tbody>
          {resources.map((resource) => (
            <Row key={resource._id}>
              <NameCell>{resource.name}</NameCell>
              <Cell>
                <StatusBadge status={resource.status} />
              </Cell>
              <Cell>
                <ModuleProgress
                  completedCount={countCompletedModules(resource)}
                  layout="compact"
                />
              </Cell>
              <Cell>{formatDate(resource.createdAt)}</Cell>
              <ActionsCell>
                <ActionGroup>
                  <ButtonLink to={`/resources/${resource.resourceId}`}>Open</ButtonLink>
                  {/* Same control type and geometry as Open; the warning colour
                      marks it as the irreversible one. */}
                  <DangerButton
                    type="button"
                    aria-label={`Delete ${resource.name}`}
                    onClick={() => onDelete(resource)}
                  >
                    Delete
                  </DangerButton>
                </ActionGroup>
              </ActionsCell>
            </Row>
          ))}
        </tbody>
      </Table>
    </TableWrapper>
  )
}
