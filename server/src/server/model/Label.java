package server.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Represents a label entity used to categorize or annotate bugs.
 */
@Entity
@Table(name = "labels")
public class Label {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long labelId;

    @Column
    private String color;

    @Column
    private String description;

    @Column
    private String value;

    /**
     * Constructs an empty Label.
     */
    public Label() {
    }

    /**
     * Constructs a Label with the specified attributes.
     *
     * @param color       Color of the label.
     * @param description Description of the label.
     * @param value       Text value of the label.
     */
    public Label(String color, String description, String value) {
        this.color = color;
        this.description = description;
        this.value = value;
    }

    /**
     * Returns the unique identifier of the label.
     *
     * @return Label ID.
     */
    public Long getLabelId() {
        return labelId;
    }

    /**
     * Sets the unique identifier of the label.
     *
     * @param labelId Label ID to set.
     */
    public void setLabelId(Long labelId) {
        this.labelId = labelId;
    }

    /**
     * Returns the color associated with the label.
     *
     * @return Label color.
     */
    public String getColor() {
        return color;
    }

    /**
     * Sets the color associated with the label.
     *
     * @param color Color to set.
     */
    public void setColor(String color) {
        this.color = color;
    }

    /**
     * Returns the description of the label.
     *
     * @return Label description.
     */
    public String getDescription() {
        return description;
    }

    /**
     * Sets the description of the label.
     *
     * @param description Description to set.
     */
    public void setDescription(String description) {
        this.description = description;
    }

    /**
     * Returns the text value of the label.
     *
     * @return Label value.
     */
    public String getValue() {
        return value;
    }

    /**
     * Sets the text value of the label.
     *
     * @param value Label value to set.
     */
    public void setValue(String value) {
        this.value = value;
    }
}
