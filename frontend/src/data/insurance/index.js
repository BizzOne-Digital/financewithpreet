// Financial Protection subpages, rendered by InsuranceSub.jsx. Keys are the URL path after /financial-protection/.
import lifeInsurance from './life-insurance'
import termLife from './term-life-insurance'
import wholeLife from './whole-life-insurance'
import universalLife from './universal-life-insurance'
import criticalIllness from './critical-illness-insurance'
import disability from './disability-insurance'
import healthDental from './health-dental-insurance'
import children from './children-insurance'
import superVisa from './visitors-to-canada-super-visa-insurance'

export const insurancePages = {
  'life-insurance': lifeInsurance,
  'life-insurance/term-life-insurance': termLife,
  'life-insurance/whole-life-insurance': wholeLife,
  'life-insurance/universal-life-insurance': universalLife,
  'critical-illness-insurance': criticalIllness,
  'disability-insurance': disability,
  'health-dental-insurance': healthDental,
  'children-insurance': children,
  'visitors-to-canada-super-visa-insurance': superVisa,
}
