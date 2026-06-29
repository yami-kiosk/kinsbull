import { SKILLS, skillCost } from '../game/skills';
import { formatKinb } from '../game/format';

export default function SkillTree({ skills, balance, onBuySkill }) {
  return (
    <div className="skill-tree">
      <div className="skill-tree__header">
        <h2>Skills</h2>
        <p>Spend $KINB to unlock upgrades — max Lv 5 each</p>
      </div>

      <div className="skill-tree__list">
        {SKILLS.map((skill) => {
          const level = skills[skill.id] ?? 0;
          const maxed = level >= skill.maxLevel;
          const cost = skillCost(skill, level);
          const canBuy = !maxed && cost !== null && balance >= cost;

          return (
            <div key={skill.id} className={`skill-card${maxed ? ' skill-card--max' : ''}`}>
              <div className="skill-card__top">
                <span className="skill-card__icon">{skill.icon}</span>
                <div className="skill-card__info">
                  <div className="skill-card__title-row">
                    <strong>{skill.name}</strong>
                    <span className="skill-card__level">
                      Lv {level}/{skill.maxLevel}
                    </span>
                  </div>
                  <p className="skill-card__desc">{skill.description}</p>
                </div>
              </div>

              <div className="skill-card__bar">
                <div
                  className="skill-card__bar-fill"
                  style={{ width: `${(level / skill.maxLevel) * 100}%` }}
                />
              </div>

              <button
                type="button"
                className="skill-card__btn"
                onClick={() => onBuySkill(skill.id)}
                disabled={!canBuy}
              >
                {maxed ? 'MAXED' : `Upgrade · ${formatKinb(cost)} $KINB`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
