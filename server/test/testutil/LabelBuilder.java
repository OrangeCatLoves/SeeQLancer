package testutil;

import server.model.Label;

/**
 * A utility class to help with building Label objects, including pre-built Label objects that can be used in testing.
 */
public class LabelBuilder {

    private Long labelId;
    private String color;
    private String description;
    private String value;

    public static final Long DEFAULT_LABELID = 1L;
    public static final String DEFAULT_COLOUR = "#1E6371";
    public static final String DEFAULT_DESCRIPTION = "default label description";
    public static final String DEFAULT_VALUE = "default label value";

    /**
     * Constructs a LabelBuilder with default values.
     */
    public LabelBuilder() {
        this.labelId =  DEFAULT_LABELID;
        this.color = DEFAULT_COLOUR;
        this.description = DEFAULT_DESCRIPTION;
        this.value = DEFAULT_VALUE;
    }

    /**
     * Sets the {@code labelId} of the {@code Label} that we are building.
     */
    public LabelBuilder withLabelId(Long labelId) {
        this.labelId = labelId;
        return this;
    }

    /**
     * Sets the {@code colour} of the {@code Label} that we are building.
     */
    public LabelBuilder withColour(String colour) {
        this.color = colour;
        return this;
    }

    /**
     * Sets the {@code description} of the {@code Label} that we are building.
     */
    public LabelBuilder withDescription(String description) {
        this.description = description;
        return this;
    }

    /**
     * Sets the {@code value} of the {@code Label} that we are building.
     */
    public LabelBuilder withValue(String value) {
        this.value = value;
        return this;
    }

    public Label build() {
        Label label = new Label(color, description, value);
        label.setLabelId(labelId);
        return label;
    }

    /**
     * Builds a default label for testing
     */
    public static final Label DEFAULT_LABEL = new LabelBuilder().build();

    /**
     * Builds a label for testing
     */
    public static final Label VALID_LABEL_2 = new LabelBuilder().withLabelId(2L).withColour("#8268D9")
            .withDescription("label 2 description").withValue("label 2 value").build();

    /**
     * Builds a label for testing
     */
    public static final Label VALID_LABEL_3 = new LabelBuilder().withLabelId(3L).withColour("#A556F9")
            .withDescription("label 3 description").withValue("label 3 value").build();

}
