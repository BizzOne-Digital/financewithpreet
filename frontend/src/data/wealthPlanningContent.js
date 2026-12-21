// Content for all Wealth Planning subpages, rendered by WealthPlanningSub.jsx via the block components.
// Each page lives in its own file under ./wealth/ to keep them manageable.
import educationPlanning from './wealth/education-planning'
import fhsa from './wealth/fhsa'
import firstHomeBuyingStrategy from './wealth/first-home-buying-strategy'
import firstHomeSavings from './wealth/first-home-savings'
import investmentPlanning from './wealth/investment-planning'
import nonRegisteredInvestments from './wealth/non-registered-investments'
import resp from './wealth/resp'
import rrif from './wealth/rrif'
import rrsp from './wealth/rrsp'
import retirementPlanning from './wealth/retirement-planning'
import tfsa from './wealth/tfsa'
import wealthBuilding from './wealth/wealth-building'

export const wealthPages = {
  'education-planning': educationPlanning,
  'fhsa': fhsa,
  'first-home-buying-strategy': firstHomeBuyingStrategy,
  'first-home-savings': firstHomeSavings,
  'investment-planning': investmentPlanning,
  'non-registered-investments': nonRegisteredInvestments,
  'resp': resp,
  'rrif': rrif,
  'rrsp': rrsp,
  'retirement-planning': retirementPlanning,
  'tfsa': tfsa,
  'wealth-building': wealthBuilding,
}
