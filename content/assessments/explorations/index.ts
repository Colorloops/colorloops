import { socialBattery } from './social-battery'
import { moodWeather } from './mood-weather'
import { innerRhythm } from './inner-rhythm'
import { workBattery } from './work-battery'
import { loveSelf } from './love-self'
import { intimacyDistance } from './intimacy-distance'
import { emotionalRecovery } from './emotional-recovery'
import { lifeOccupation } from './life-occupation'
import { cityAnimal } from './city-animal'
import { relationshipStrategy } from './relationship-strategy'

export const explorations = [
  socialBattery, moodWeather, innerRhythm, workBattery, loveSelf,
  intimacyDistance, emotionalRecovery, lifeOccupation, cityAnimal, relationshipStrategy,
] as const
