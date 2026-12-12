import {
  ClockIcon,
  DiamondGemIcon,
  SparkleIcon,
} from '../common/Icons';

export function ValuesSection() {
  return (
    <section className="values">
      <div className="values-grid">
        <div className="value reveal">
          <SparkleIcon />
          <h4>Hand-Finished</h4>
          <p>
            Every seam, trim and quilt pattern is finished by hand in small
            studio batches.
          </p>
        </div>
        <div className="value reveal">
          <ClockIcon />
          <h4>Made To Order</h4>
          <p>
            Bags and select abayas are cut only once you order, reducing fabric
            waste.
          </p>
        </div>
        <div className="value reveal">
          <DiamondGemIcon />
          <h4>Considered Fabric</h4>
          <p>
            Jacquard, chiffon and modal sourced for how they drape, breathe and
            age.
          </p>
        </div>
      </div>
    </section>
  );
}
