import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type ContentEntry = {
    key : Text;
    value : Text;
  };

  module ContentEntry {
    public func compare(contentEntry1 : ContentEntry, contentEntry2 : ContentEntry) : Order.Order {
      switch (Text.compare(contentEntry1.key, contentEntry2.key)) {
        case (#equal) { Text.compare(contentEntry1.value, contentEntry2.value) };
        case (order) { order };
      };
    };
  };

  let content = Map.empty<Text, Text>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Initialize with default content
  public shared ({ caller }) func initialize() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Only admin can initialize content");
    };

    let defaultContentArray = [
      ("header_title", "🎉 शुभ समाचार! अब आपकी ऑफिस हिंदी ई-बुक उपलब्ध है! ❤️"),
      ("hero_subtitle", "ऑफिस में उत्कृष्टता, खुशियाँ, और सफलता पाने के लिए आपको हमारी विशेष ई-बुक प्रदान की जा रही है। चुनौतियों से निपटना, संघर्ष करना, और अपनी कड़ी मेहनत से आगे बढ़ने का जज़्बा ही परमेश्वर के प्रेम का सच्चा उदाहरण है। इस ई-बुक को पाकर अपने ऑफिस जीवन में सच्ची सफलता और संतुष्टि पाने का मार्गदर्शन प्राप्त करें। 🌟"),
      ("about_text", "इस ई-बुक में आपको मिलेगा:\n\n✅ प्रोडक्टिविटी बढ़ाने के सर्वोत्तम उपाय\n✅ ऑफिस चुनौतियों का सामना करने के सुझाव\n✅ कार्य संतुलन बनाने के व्यवहारिक तरीके\n✅ खुश और सफल जीवन के आत्मिक संदर्भ\n\nयह ई-बुक हर उस व्यक्ति के लिए है जो अपने ऑफिस जीवन को उत्कृष्ट बनाना चाहता है।"),
      ("offer_text", "🎁 सीमित समय के लिए - विशेष 60% छूट! आप इस ई-बुक को केवल 99 रुपये में प्राप्त कर सकते हैं!\n\nबुक तुरंत पाने के लिए नीचे क्लिक करें और अपना पेमेंट सुरक्षित करें।"),
      ("cta_button1_text", "अब ई-बुक प्राप्त करें"),
      ("cta_button2_text", "Buy Now for ₹99 Only"),
      ("footer_disclaimer", "यह ई-बुक हिंदी में है और इसे तुरंत डाउनलोड किया जा सकता है। कोई फिजिकल डिलीवरी नहीं है।"),
      ("payment_url", "https://example.com/payment"),
      ("book_image_url", "https://example.com/book-cover.jpg"),
      ("testimonials_section_title", "पाठकों की राय"),
      ("testimonial_1", "\"यह ई-बुक बेहद प्रेरणादायक है। ऑफिस जीवन में वास्तव में मददगार! - रमेश कुमार\""),
      ("testimonial_2", " \"प्रैक्टिकल और सार्थक सामग्री। धन्यवाद! - सुनीता सिंह\""),
      ("faq_section_title", "अक्सर पूछे जाने वाले सवाल"),
      ("faq_question_1", "क्या यह किताब हिंदी में है?"),
      ("faq_answer_1", "हाँ, यह पूरी तरह से हिंदी में है।"),
      ("faq_question_2", "क्या यह फिजिकल बुक है?"),
      ("faq_answer_2", "नहीं, यह एक डिजिटल ई-बुक है जिसे आप तुरंत डाउनलोड कर सकते हैं।"),
      ("contact_section_title", "संपर्क जानकारी"),
      ("contact_email", "support@example.com")
    ];

    for ((key, value) in defaultContentArray.values()) {
      content.add(key, value);
    };
  };

  // Get all content as key-value pairs
  public query ({ caller }) func getContent() : async [ContentEntry] {
    content.toArray().map(func((key, value)) { { key; value } }).sort();
  };

  // Update content (admin only)
  public shared ({ caller }) func updateContent(key : Text, value : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Only admin can update content");
    };
    content.add(key, value);
  };
};
