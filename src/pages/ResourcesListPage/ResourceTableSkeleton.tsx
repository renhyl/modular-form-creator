import { Skeleton } from '../../components/Skeleton'
import { Cell, HeadCell, Row, Table, TableWrapper } from './ResourceTable.styles'

const PLACEHOLDER_ROWS = [0, 1, 2, 3, 4]

/** Mirrors the table layout so the list does not shift when data arrives. */
export function ResourceTableSkeleton() {
  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            <HeadCell scope="col">Name</HeadCell>
            <HeadCell scope="col">Status</HeadCell>
            <HeadCell scope="col">Modules</HeadCell>
            <HeadCell scope="col">Created</HeadCell>
            <HeadCell scope="col" />
          </tr>
        </thead>
        <tbody>
          {PLACEHOLDER_ROWS.map((row) => (
            <Row key={row}>
              <Cell>
                <Skeleton width="60%" />
              </Cell>
              <Cell>
                <Skeleton width="72px" height="22px" radius="999px" />
              </Cell>
              <Cell>
                <Skeleton width="120px" />
              </Cell>
              <Cell>
                <Skeleton width="90px" />
              </Cell>
              <Cell>
                <Skeleton width="100px" height="32px" radius="999px" />
              </Cell>
            </Row>
          ))}
        </tbody>
      </Table>
    </TableWrapper>
  )
}
