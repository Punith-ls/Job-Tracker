import { BriefcaseIcon } from "./Icons";

function EmptyState({ title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <BriefcaseIcon size={22} />
      </div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-text">{description}</p>
      {action}
    </div>
  );
}

export default EmptyState;
