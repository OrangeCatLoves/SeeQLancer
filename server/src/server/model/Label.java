package server.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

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

    public Label() {
    }

    public Label(String color, String description, String value) {
        this.color = color;
        this.description = description;
        this.value = value;
    }

    public Long getLabelId() {
        return labelId;
    }

    // for testing purposes
    public void setLabelId(Long labelId) {
        this.labelId = labelId;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }
}
