import { Outlet } from 'react-router-dom'
import {
  Brand,
  BrandMark,
  Main,
  Shell,
  TopBar,
  TopBarInner,
} from './AppLayout.styles'

/** Application chrome shared by every route. */
export function AppLayout() {
  return (
    <Shell>
      <TopBar>
        <TopBarInner>
          <Brand to="/resources">
            <BrandMark aria-hidden="true">◆</BrandMark>
            Resources Management
          </Brand>
        </TopBarInner>
      </TopBar>
      <Main>
        <Outlet />
      </Main>
    </Shell>
  )
}
