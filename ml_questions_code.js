// Code Practice Questions: Curated Scikit-Learn/Python Bank + Procedural Code Generators
// Guarantees 1,000+ (and virtually unlimited) unique, syntactically verified code questions per chapter

(function (global) {
  'use strict';
  const C = global.MLQuestionCore;
  const { randInt, pick, sampleUnique, fmt, fmtFixed, comb, buildMcq, numericDistractors } = C;

  // =========================================================================
  // 1. CURATED CODE QUESTIONS (All 17 Chapters)
  // =========================================================================
  const curatedCode = [
    // 1. Machine Learning Basic
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "Which scikit-learn module is used to split data into training and testing sets?",
      options: [
        "`from sklearn.preprocessing import train_test_split`",
        "`from sklearn.model_selection import train_test_split`",
        "`from sklearn.metrics import train_test_split`",
        "`from sklearn.linear_model import train_test_split`"
      ],
      correctIndex: 1,
      explanation: "`train_test_split` belongs to `sklearn.model_selection`."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Medium",
      text: "In `train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)`, what does `stratify=y` guarantee?",
      options: [
        "All numeric features in `X` are scaled to zero mean.",
        "Both train and test splits maintain the same class label proportions as `y`.",
        "Rows are sorted alphabetically before splitting.",
        "Missing values in `X` are automatically dropped."
      ],
      correctIndex: 1,
      explanation: "`stratify=y` performs stratified sampling so minority and majority classes keep their exact proportions across train and test sets."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Hard",
      text: "Which scikit-learn workflow prevents preprocessing data leakage during model evaluation?",
      options: [
        "`X_scaled = StandardScaler().fit_transform(X); X_tr, X_te, y_tr, y_te = train_test_split(X_scaled, y)`",
        "`pipe = make_pipeline(StandardScaler(), LogisticRegression()); pipe.fit(X_train, y_train); pipe.score(X_test, y_test)`",
        "`scaler.fit_transform(X_train); scaler.fit_transform(X_test)`",
        "`model.fit(X, y); model.score(X_test, y_test)`"
      ],
      correctIndex: 1,
      explanation: "Wrapping preprocessing inside a `Pipeline` and fitting only on `X_train` ensures test statistics never leak into scaling or model parameters."
    },

    // 2. Linear and Polynomial Regression
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Easy",
      text: "How do you instantiate and train a standard Linear Regression model in scikit-learn?",
      options: [
        "`model = LinearRegression().predict(X, y)`",
        "`model = LinearRegression(); model.fit(X_train, y_train)`",
        "`model = LinearRegression().score(X_test, y_test)`",
        "`model = LinearRegression(); model.train(X, y)`"
      ],
      correctIndex: 1,
      explanation: "Instantiate `LinearRegression()` and call `.fit(X_train, y_train)` to learn `.coef_` and `.intercept_`."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Medium",
      text: "After fitting `lr = LinearRegression().fit(X_train, y_train)`, which attributes store the learned slopes and intercept?",
      options: [
        "`lr.weights` and `lr.bias`",
        "`lr.coef_` and `lr.intercept_`",
        "`lr.slopes_` and `lr.alpha_`",
        "`lr.beta_` and `lr.constant_`"
      ],
      correctIndex: 1,
      explanation: "Scikit-learn uses trailing underscores for fitted attributes: `lr.coef_` holds feature slopes and `lr.intercept_` holds the intercept."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Hard",
      text: "Why does `LinearRegression().fit(df['area'], df['price'])` raise a `ValueError` in scikit-learn?",
      options: [
        "Because Pandas Series cannot hold floats.",
        "Because `df['area']` is a 1D Series while `fit()` expects a 2D feature matrix like `df[['area']]`.",
        "Because `LinearRegression` requires at least 2 distinct features.",
        "Because `fit()` expects `(y, X)` order instead of `(X, y)`."
      ],
      correctIndex: 1,
      explanation: "Scikit-learn estimators require a 2D array `(n_samples, n_features)` for `X`. Use `df[['area']]` or `.values.reshape(-1, 1)`."
    },

    // 3. Feature Engineering
    {
      chapter: "Feature Engineering",
      difficulty: "Medium",
      text: "Which code creates quadratic polynomial features from a matrix `X`?",
      options: [
        "`X_poly = PolynomialFeatures(degree=2).fit_transform(X)`",
        "`X_poly = X ** 2`",
        "`X_poly = StandardScaler().fit_transform(X)`",
        "`X_poly = OneHotEncoder().fit_transform(X)`"
      ],
      correctIndex: 0,
      explanation: "`PolynomialFeatures(degree=2)` from `sklearn.preprocessing` creates original features, squared terms, and pairwise cross-products."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Easy",
      text: "Which scikit-learn class imputes missing numerical values with the training column median?",
      options: [
        "`SimpleImputer(strategy='median')`",
        "`MissingFiller(method='median')`",
        "`StandardScaler(fill='median')`",
        "`ColumnImputer(mode='median')`"
      ],
      correctIndex: 0,
      explanation: "`SimpleImputer(strategy='median')` from `sklearn.impute` learns training medians during `.fit()` and fills NaNs cleanly in `.transform()`."
    },

    // 4. Encoding Categorical Variables
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Easy",
      text: "How do you generate dummy variable columns from a Pandas DataFrame while dropping the first category to avoid multicollinearity?",
      options: [
        "`pd.get_dummies(df, drop_first=True)`",
        "`df.encode_dummies(drop=1)`",
        "`LabelEncoder().fit_transform(df)`",
        "`pd.factorize(df, drop_first=True)`"
      ],
      correctIndex: 0,
      explanation: "`pd.get_dummies(df, drop_first=True)` drops the baseline category for each categorical column, producing K - 1 dummy columns."
    },
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Medium",
      text: "Which `OneHotEncoder` setting prevents a `ValueError` when the test set contains a brand-new unseen category?",
      options: [
        "`OneHotEncoder(drop='unknown')`",
        "`OneHotEncoder(handle_unknown='ignore')`",
        "`OneHotEncoder(skip_errors=True)`",
        "`OneHotEncoder(unknown='zero')`"
      ],
      correctIndex: 1,
      explanation: "`handle_unknown='ignore'` encodes unseen test categories as an all-zero vector instead of raising an exception."
    },

    // 5. Feature Scaling
    {
      chapter: "Feature Scaling",
      difficulty: "Easy",
      text: "Which scikit-learn transformer standardizes features by removing the mean and scaling to unit variance?",
      options: [
        "`MinMaxScaler()`",
        "`StandardScaler()`",
        "`RobustScaler()`",
        "`Normalizer()`"
      ],
      correctIndex: 1,
      explanation: "`StandardScaler()` transforms each feature to z = (x - mean) / std."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Medium",
      text: "After calling `X_train_s = scaler.fit_transform(X_train)`, how must you scale `X_test`?",
      options: [
        "`X_test_s = scaler.fit_transform(X_test)`",
        "`X_test_s = scaler.transform(X_test)`",
        "`X_test_s = StandardScaler().fit_transform(X_test)`",
        "`X_test_s = scaler.fit(X_test)`"
      ],
      correctIndex: 1,
      explanation: "Always call `.transform(X_test)` using the training-fitted scaler so test data is scaled with training mean/std without leakage."
    },

    // 6. L1 and L2 regularization
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Easy",
      text: "Which model class represents Ridge Regression with L2 regularization in scikit-learn?",
      options: [
        "`from sklearn.linear_model import Lasso`",
        "`from sklearn.linear_model import Ridge`",
        "`from sklearn.linear_model import ElasticNet`",
        "`from sklearn.linear_model import LogisticRegression`"
      ],
      correctIndex: 1,
      explanation: "`Ridge` in `sklearn.linear_model` applies L2 regularization controlled by `alpha`."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Medium",
      text: "After fitting a `Lasso` model, which expression counts how many feature coefficients were shrunk to exact zero?",
      options: [
        "`np.sum(lasso.coef_ == 0)`",
        "`len(lasso.zero_features_)`",
        "`lasso.n_dropped_`",
        "`np.count_nonzero(lasso.coef_)`"
      ],
      correctIndex: 0,
      explanation: "`lasso.coef_ == 0` creates a boolean mask of eliminated features, and `np.sum(...)` counts them."
    },

    // 7. Evaluating Classification model
    {
      chapter: "Evaluating Classification model",
      difficulty: "Easy",
      text: "What scikit-learn function prints Precision, Recall, F1-score, and Support for every class?",
      options: [
        "`confusion_matrix(y_true, y_pred)`",
        "`classification_report(y_true, y_pred)`",
        "`accuracy_score(y_true, y_pred)`",
        "`r2_score(y_true, y_pred)`"
      ],
      correctIndex: 1,
      explanation: "`classification_report(y_true, y_pred)` generates a complete per-class precision, recall, F1, and support table."
    },
    {
      chapter: "Evaluating Classification model",
      difficulty: "Hard",
      text: "In binary classification, what exact order does `confusion_matrix(y_true, y_pred).ravel()` unpack into?",
      options: [
        "`tp, fp, fn, tn`",
        "`tn, fp, fn, tp`",
        "`tp, fn, fp, tn`",
        "`tn, fn, fp, tp`"
      ],
      correctIndex: 1,
      explanation: "Scikit-learn orders rows as actual [0, 1] and columns as predicted [0, 1], so `.ravel()` unpacks as `tn, fp, fn, tp`."
    },

    // 8. Logistic Regression
    {
      chapter: "Logistic Regression",
      difficulty: "Medium",
      text: "Which parameter controls regularization strength in scikit-learn's `LogisticRegression`, and how does it behave?",
      options: [
        "`alpha`, where higher values mean stronger regularization.",
        "`C`, where lower values mean stronger regularization.",
        "`C`, where higher values mean stronger regularization.",
        "`lambda_`, where lower values mean weaker regularization."
      ],
      correctIndex: 1,
      explanation: "`C = 1 / lambda` is the INVERSE regularization strength: smaller `C` applies stronger regularization."
    },
    {
      chapter: "Logistic Regression",
      difficulty: "Easy",
      text: "How do you extract the predicted probabilities of the positive class (class 1) from a fitted `LogisticRegression` model?",
      options: [
        "`model.predict(X_test)[:, 1]`",
        "`model.predict_proba(X_test)[:, 1]`",
        "`model.proba_(X_test)`",
        "`model.decision_proba(X_test)`"
      ],
      correctIndex: 1,
      explanation: "`predict_proba(X_test)` returns an `(n_samples, 2)` array where column `0` is P(y=0) and column `1` is P(y=1)."
    },

    // 9. K -nearest neighbour (KNN) Classifier
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Easy",
      text: "Which configuration creates a 5-neighbor KNN classifier using Euclidean distance?",
      options: [
        "`KNeighborsClassifier(n_neighbors=5, metric='minkowski', p=2)`",
        "`KNeighborsClassifier(n_neighbors=5, metric='manhattan')`",
        "`KNeighborsClassifier(k=5, dist='euclidean')`",
        "`KNeighborsClassifier(n_neighbors=5, p=1)`"
      ],
      correctIndex: 0,
      explanation: "Minkowski distance with `p=2` is Euclidean distance (also the default in `KNeighborsClassifier`)."
    },
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Medium",
      text: "How do you configure KNN so closer neighbors have greater voting weight than farther neighbors?",
      options: [
        "`KNeighborsClassifier(n_neighbors=7, weights='distance')`",
        "`KNeighborsClassifier(n_neighbors=7, weights='uniform')`",
        "`KNeighborsClassifier(n_neighbors=7, weighted=True)`",
        "`KNeighborsClassifier(n_neighbors=7, metric='weighted')`"
      ],
      correctIndex: 0,
      explanation: "Setting `weights='distance'` weights each neighbor's vote inversely by its distance (1 / d)."
    },

    // 10. Decision Tree Classifier
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Easy",
      text: "How do you limit a Decision Tree's maximum depth to 4 to prevent overfitting?",
      options: [
        "`DecisionTreeClassifier(max_depth=4)`",
        "`DecisionTreeClassifier(prune_depth=4)`",
        "`DecisionTreeClassifier(min_samples_split=4)`",
        "`DecisionTreeClassifier(depth_limit=4)`"
      ],
      correctIndex: 0,
      explanation: "`max_depth` caps the longest path from the root node to any leaf."
    },
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Medium",
      text: "How do you train a Decision Tree using Shannon Entropy instead of Gini Impurity in scikit-learn?",
      options: [
        "`DecisionTreeClassifier(criterion='entropy')`",
        "`DecisionTreeClassifier(metric='entropy')`",
        "`DecisionTreeClassifier(loss='shannon')`",
        "`DecisionTreeClassifier(impurity='entropy')`"
      ],
      correctIndex: 0,
      explanation: "The `criterion` parameter defaults to `'gini'` and can be switched to `'entropy'` or `'log_loss'`."
    },

    // 11. Voting Classifier
    {
      chapter: "Voting Classifier",
      difficulty: "Medium",
      text: "How do you create a soft Voting Classifier combining `log_reg` and `knn`?",
      options: [
        "`VotingClassifier(estimators=[log_reg, knn], voting='soft')`",
        "`VotingClassifier(estimators=[('lr', log_reg), ('knn', knn)], voting='soft')`",
        "`VotingClassifier(models=[log_reg, knn], mode='soft')`",
        "`VotingClassifier(estimators=[('lr', log_reg), ('knn', knn)], voting='hard')`"
      ],
      correctIndex: 1,
      explanation: "`VotingClassifier` requires `estimators` to be a list of `(name_string, estimator)` tuples and `voting='soft'`."
    },
    {
      chapter: "Voting Classifier",
      difficulty: "Hard",
      text: "Why does adding a default `SVC()` to `VotingClassifier(..., voting='soft')` raise an `AttributeError`?",
      options: [
        "Because `SVC` cannot be used in ensembles.",
        "Because `SVC` defaults to `probability=False`, so `.predict_proba()` is disabled unless you pass `SVC(probability=True)`.",
        "Because `VotingClassifier` only accepts tree models for soft voting.",
        "Because `SVC` requires `voting='kernel'`."
      ],
      correctIndex: 1,
      explanation: "Soft voting calls `.predict_proba()` on every estimator. You must initialize `SVC(probability=True)` to enable Platt scaling probabilities."
    },

    // 12. Bootstrap
    {
      chapter: "Bootstrap",
      difficulty: "Easy",
      text: "How do you draw a bootstrap sample of 100 rows WITH replacement from Pandas DataFrame `df`?",
      options: [
        "`df.sample(n=100, replace=True)`",
        "`df.sample(n=100, replace=False)`",
        "`df.resample('100D')`",
        "`df.take(100)`"
      ],
      correctIndex: 0,
      explanation: "`df.sample(..., replace=True)` performs random sampling with replacement."
    },
    {
      chapter: "Bootstrap",
      difficulty: "Medium",
      text: "Which scikit-learn utility function performs paired bootstrap resampling of `(X, y)` together?",
      options: [
        "`from sklearn.utils import resample; X_b, y_b = resample(X, y, replace=True)`",
        "`from sklearn.model_selection import bootstrap; X_b, y_b = bootstrap(X, y)`",
        "`from sklearn.preprocessing import BootstrapScaler`",
        "`X_b = resample(X); y_b = resample(y)`"
      ],
      correctIndex: 0,
      explanation: "Passing both `X` and `y` to a single `resample(X, y, replace=True)` call resamples matching row indices so features stay paired with labels."
    },

    // 13. Bagging and Random Forest
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Easy",
      text: "Which import statement provides Random Forest Classification in scikit-learn?",
      options: [
        "`from sklearn.ensemble import BaggingClassifier`",
        "`from sklearn.ensemble import RandomForestClassifier`",
        "`from sklearn.tree import RandomForestClassifier`",
        "`from sklearn.ensemble import GradientBoostingClassifier`"
      ],
      correctIndex: 1,
      explanation: "`RandomForestClassifier` lives in `sklearn.ensemble`."
    },
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Medium",
      text: "How do you enable Out-of-Bag validation scoring when training a `RandomForestClassifier`?",
      options: [
        "`rf = RandomForestClassifier(oob_score=True); rf.fit(X, y); print(rf.oob_score_)`",
        "`rf = RandomForestClassifier(bootstrap=False, oob_score=True)`",
        "`rf = RandomForestClassifier(); rf.compute_oob(X, y)`",
        "`rf = RandomForestClassifier(cv_oob=5)`"
      ],
      correctIndex: 0,
      explanation: "Set `oob_score=True` (with default `bootstrap=True`), fit the model, and read `rf.oob_score_`."
    },

    // 14. Support Vector Machine
    {
      chapter: "Support Vector Machine",
      difficulty: "Easy",
      text: "How do you configure an SVM classifier to use an RBF kernel with `C=10`?",
      options: [
        "`SVC(kernel='linear', C=10)`",
        "`SVC(kernel='rbf', C=10)`",
        "`SVC(kernel='poly', degree=10)`",
        "`SVC(type='rbf', cost=10)`"
      ],
      correctIndex: 1,
      explanation: "Use `SVC(kernel='rbf', C=10)` from `sklearn.svm`."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Medium",
      text: "After fitting `svc = SVC().fit(X_train, y_train)`, which attribute returns the actual support vector coordinates?",
      options: [
        "`svc.support_vectors_`",
        "`svc.margin_points_`",
        "`svc.vectors_`",
        "`svc.hyperplane_`"
      ],
      correctIndex: 0,
      explanation: "`svc.support_vectors_` stores the array of support vector feature rows, and `svc.n_support_` gives the count per class."
    },

    // 15. Cross Validation
    {
      chapter: "Cross Validation",
      difficulty: "Easy",
      text: "How do you perform 5-fold cross-validation returning accuracy scores for each fold?",
      options: [
        "`cross_val_score(model, X, y, cv=5, scoring='accuracy')`",
        "`model.cross_validate(X, y, folds=5)`",
        "`KFold(n_splits=5).fit(model, X, y)`",
        "`GridSearchCV(model, cv=5).fit(X, y)`"
      ],
      correctIndex: 0,
      explanation: "`cross_val_score` from `sklearn.model_selection` runs K-fold splits and returns an array of K validation scores."
    },
    {
      chapter: "Cross Validation",
      difficulty: "Hard",
      text: "Why does `cross_val_score(..., scoring='neg_mean_squared_error')` return NEGATIVE numbers in scikit-learn?",
      options: [
        "Because MSE can be negative when residuals are negative.",
        "Because scikit-learn follows a 'higher score is better' convention across all scorers, so loss metrics are negated.",
        "Because the test set was not scaled.",
        "Because `cv=5` subtracts 5 from each MSE."
      ],
      correctIndex: 1,
      explanation: "Scikit-learn maximizes all scoring functions uniformly. Negate the output (`-scores.mean()`) to recover positive MSE."
    },

    // 16. Unsupervised machine learning
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Easy",
      text: "Which import loads Principal Component Analysis (`PCA`) in scikit-learn?",
      options: [
        "`from sklearn.cluster import PCA`",
        "`from sklearn.decomposition import PCA`",
        "`from sklearn.manifold import PCA`",
        "`from sklearn.preprocessing import PCA`"
      ],
      correctIndex: 1,
      explanation: "`PCA` is in `sklearn.decomposition`."
    },
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Medium",
      text: "In scikit-learn's `DBSCAN`, which cluster label value represents noise (outlier) points?",
      options: [
        "`0`",
        "`-1`",
        "`None`",
        "`999`"
      ],
      correctIndex: 1,
      explanation: "`DBSCAN.labels_` assigns `-1` to all points that do not belong to any dense cluster."
    },

    // 17. K mean Clustering
    {
      chapter: "K mean Clustering",
      difficulty: "Easy",
      text: "Which attribute of a fitted `KMeans` object stores the Within-Cluster Sum of Squares (WCSS) used for the Elbow Method?",
      options: [
        "`km.wcss_`",
        "`km.inertia_`",
        "`km.loss_`",
        "`km.score_`"
      ],
      correctIndex: 1,
      explanation: "`km.inertia_` stores the sum of squared distances of samples to their closest cluster center."
    },
    {
      chapter: "K mean Clustering",
      difficulty: "Medium",
      text: "How do you retrieve the cluster assignments for training matrix `X` using `KMeans(n_clusters=3)`?",
      options: [
        "`labels = KMeans(n_clusters=3, random_state=42).fit_predict(X)`",
        "`labels = KMeans(n_clusters=3, random_state=42).predict(X)` (without fitting first)",
        "`labels = KMeans(n_clusters=3).transform(X)`",
        "`labels = KMeans(n_clusters=3).fit(X, y).classes_`"
      ],
      correctIndex: 0,
      explanation: "`.fit_predict(X)` fits the centroids and returns the cluster labels in one call; calling `.predict(X)` before `.fit(X)` raises `NotFittedError`."
    }
  ];

  // =========================================================================
  // 2. PROCEDURAL CODE GENERATORS (4+ Families per Chapter across ALL 17 Chapters)
  // =========================================================================

  // ---------- CH 1: Machine Learning Basic (Code) ----------
  const genCodeMLBasic = [
    // Family 1: train_test_split Output Shape (Easy)
    (rng, chapter) => {
      const n = randInt(rng, 4, 80) * 50;
      const d = randInt(rng, 3, 30);
      const ts = pick(rng, [0.1, 0.2, 0.25, 0.3, 0.4]);
      const nTest = Math.round(n * ts);
      const nTrain = n - nTest;
      const ask = pick(rng, ['X_train', 'X_test', 'y_train', 'y_test']);
      const ans = ask === 'X_train' ? `(${nTrain}, ${d})`
        : ask === 'X_test' ? `(${nTest}, ${d})`
        : ask === 'y_train' ? `(${nTrain},)`
        : `(${nTest},)`;
      const wrongPool = [
        `(${nTrain}, ${d})`, `(${nTest}, ${d})`, `(${nTrain},)`, `(${nTest},)`,
        `(${n}, ${d})`, `(${d}, ${nTrain})`, `(${nTest}, 1)`, `(${nTrain}, ${d - 1})`
      ].filter(x => x !== ans);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Given \`X.shape == (${n}, ${d})\` and \`y.shape == (${n},)\`, you run:\n\`\`\`python\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=${ts}, random_state=42)\n\`\`\`\nWhat is \`${ask}.shape\`?`,
        correct: `\`${ans}\``,
        distractors: sampleUnique(rng, wrongPool, 3).map(x => `\`${x}\``),
        explanation: `With \`test_size=${ts}\` on ${n} rows, test gets ${nTest} rows and train gets ${nTrain} rows; feature matrices keep ${d} columns and 1D target arrays have shape \`(rows,)\`. So \`${ask}.shape == ${ans}\`.`
      });
    },
    // Family 2: Sklearn Module Import Lookup (Easy/Medium)
    (rng, chapter) => {
      const mapping = [
        { cls: "train_test_split", mod: "sklearn.model_selection" },
        { cls: "cross_val_score", mod: "sklearn.model_selection" },
        { cls: "GridSearchCV", mod: "sklearn.model_selection" },
        { cls: "StratifiedKFold", mod: "sklearn.model_selection" },
        { cls: "StandardScaler", mod: "sklearn.preprocessing" },
        { cls: "MinMaxScaler", mod: "sklearn.preprocessing" },
        { cls: "OneHotEncoder", mod: "sklearn.preprocessing" },
        { cls: "PolynomialFeatures", mod: "sklearn.preprocessing" },
        { cls: "SimpleImputer", mod: "sklearn.impute" },
        { cls: "ColumnTransformer", mod: "sklearn.compose" },
        { cls: "Pipeline", mod: "sklearn.pipeline" },
        { cls: "LinearRegression", mod: "sklearn.linear_model" },
        { cls: "LogisticRegression", mod: "sklearn.linear_model" },
        { cls: "Ridge", mod: "sklearn.linear_model" },
        { cls: "Lasso", mod: "sklearn.linear_model" },
        { cls: "KNeighborsClassifier", mod: "sklearn.neighbors" },
        { cls: "DecisionTreeClassifier", mod: "sklearn.tree" },
        { cls: "RandomForestClassifier", mod: "sklearn.ensemble" },
        { cls: "VotingClassifier", mod: "sklearn.ensemble" },
        { cls: "SVC", mod: "sklearn.svm" },
        { cls: "KMeans", mod: "sklearn.cluster" },
        { cls: "PCA", mod: "sklearn.decomposition" },
        { cls: "confusion_matrix", mod: "sklearn.metrics" },
        { cls: "roc_auc_score", mod: "sklearn.metrics" }
      ];
      const item = pick(rng, mapping);
      const varName = pick(rng, ['model', 'obj', 'estimator', 'step', 'tool']);
      const seed = randInt(rng, 1, 999);
      const allMods = [...new Set(mapping.map(m => m.mod))].filter(m => m !== item.mod);
      const wrongMods = sampleUnique(rng, allMods, 3);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which import statement correctly loads \`${item.cls}\` in scikit-learn (script #${seed})?`,
        correct: `\`from ${item.mod} import ${item.cls}\``,
        distractors: wrongMods.map(m => `\`from ${m} import ${item.cls}\``),
        explanation: `In scikit-learn, \`${item.cls}\` is defined inside \`${item.mod}\`.`
      });
    },
    // Family 3: Pandas Feature-Target Separation Code (Medium)
    (rng, chapter) => {
      const targetCols = ['Survived', 'Price', 'Churn', 'Default', 'Salary', 'Fraud', 'Purchase', 'Diagnosis'];
      const idCols = ['CustomerID', 'PassengerId', 'RecordID', 'UserID', 'OrderID'];
      const tCol = pick(rng, targetCols);
      const iCol = pick(rng, idCols);
      const nCols = randInt(rng, 6, 25);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A ${nCols}-column DataFrame \`df\` contains target \`'${tCol}'\` and non-predictive identifier \`'${iCol}'\`. Which snippet cleanly builds feature matrix \`X\` and target \`y\` without leaking the target or ID?`,
        correct: `\`X = df.drop(columns=['${tCol}', '${iCol}']); y = df['${tCol}']\``,
        distractors: [
          `\`X = df.drop(['${iCol}']); y = df['${tCol}']\``,
          `\`X = df[['${tCol}', '${iCol}']]; y = df.drop(columns=['${tCol}'])\``,
          `\`X = df.drop(columns=['${tCol}', '${iCol}'], axis=0); y = df['${tCol}']\``
        ],
        explanation: `Use \`df.drop(columns=['${tCol}', '${iCol}'])\` (column axis) for \`X\` and \`df['${tCol}']\` for 1D target \`y\`.`
      });
    },
    // Family 4: Reproducible Stratified Split & Unpacking Order Bug (Hard)
    (rng, chapter) => {
      const ts = pick(rng, [0.15, 0.2, 0.25, 0.3]);
      const rs = randInt(rng, 0, 2026);
      const bugType = pick(rng, ['unpack_order', 'time_shuffle', 'integer_test']);
      if (bugType === 'unpack_order') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `Spot the bug in:\n\`\`\`python\nX_train, y_train, X_test, y_test = train_test_split(X, y, test_size=${ts}, random_state=${rs})\n\`\`\`\nWhat is wrong with this unpacking?`,
          correct: `\`train_test_split\` returns \`(X_train, X_test, y_train, y_test)\`, so \`y_train\` actually receives \`X_test\`!`,
          distractors: [
            `\`random_state=${rs}\` must be a string rather than an integer.`,
            `\`test_size=${ts}\` must be greater than 0.5.`,
            `\`train_test_split\` only returns 2 arrays: \`(train_df, test_df)\`.`
          ],
          explanation: `Scikit-learn splits each input array into train/test consecutively: \`X_train, X_test, y_train, y_test\`. Swapping \`X_test\` and \`y_train\` breaks downstream \`.fit()\`.`
        });
      } else if (bugType === 'time_shuffle') {
        const rows = randInt(rng, 200, 5000);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `You have ${rows} daily time-ordered sales rows in \`X, y\`. Which \`train_test_split\` call preserves chronological order so the test set contains ONLY the latest ${Math.round(ts * 100)}% of dates?`,
          correct: `\`train_test_split(X, y, test_size=${ts}, shuffle=False)\``,
          distractors: [
            `\`train_test_split(X, y, test_size=${ts}, stratify=y)\``,
            `\`train_test_split(X, y, test_size=${ts}, random_state=${rs})\``,
            `\`train_test_split(X, y, test_size=${ts}, order='chronological')\``
          ],
          explanation: `By default \`shuffle=True\`, which mixes future dates into training. Setting \`shuffle=False\` keeps the last ${Math.round(ts * 100)}% strictly as the future test set.`
        });
      } else {
        const n = randInt(rng, 10, 80) * 20;
        const k = randInt(rng, 15, 95);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `With \`len(X) == ${n}\`, what does \`train_test_split(X, y, test_size=${k}, random_state=${rs})\` produce?`,
          correct: `Exactly ${k} test rows and ${n - k} training rows`,
          distractors: [
            `A ValueError because \`test_size\` must be a float between 0 and 1`,
            `${k}% of rows in the test set (${Math.round(n * k / 100)} rows)`,
            `Exactly ${k} training rows and ${n - k} test rows`
          ],
          explanation: `When \`test_size\` is an integer, scikit-learn interprets it as the exact number of test samples (${k}), leaving ${n} - ${k} = ${n - k} training samples.`
        });
      }
    }
  ];

  // ---------- CH 2: Linear and Polynomial Regression (Code) ----------
  const genCodeLinReg = [
    // Family 1: Predicting model.predict() Output from coef_ & intercept_ (Easy/Medium)
    (rng, chapter) => {
      const b0 = randInt(rng, -15, 40);
      const w1 = randInt(rng, 1, 12);
      const w2 = randInt(rng, -6, 10);
      const x1 = randInt(rng, 1, 15);
      const x2 = randInt(rng, 1, 12);
      const out = b0 + w1 * x1 + w2 * x2;
      const dist = numericDistractors(rng, out, [
        w1 * x1 + w2 * x2,
        b0 + w1 * x2 + w2 * x1,
        b0 + w1 * x1 - w2 * x2,
        out + b0
      ], v => `\`array([${fmt(v, 1)}])\``);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A fitted \`LinearRegression\` model has \`lr.intercept_ = ${b0}.0\` and \`lr.coef_ = np.array([${w1}.0, ${w2}.0])\`. What does \`lr.predict([[${x1}, ${x2}]])\` return?`,
        correct: `\`array([${fmt(out, 1)}])\``,
        distractors: dist,
        explanation: `\`lr.predict([[${x1}, ${x2}]])\` computes \`intercept_ + coef_[0]*${x1} + coef_[1]*${x2} = ${b0} + ${w1}*${x1} + (${w2})*${x2} = ${out}\`.`
      });
    },
    // Family 2: Computing RMSE / MSE / MAE / R^2 in Python (Medium)
    (rng, chapter) => {
      const yTrue = [randInt(rng, 10, 40), randInt(rng, 10, 40), randInt(rng, 10, 40)];
      const e = [randInt(rng, -4, 4), randInt(rng, -4, 4), randInt(rng, -4, 4)];
      if (e.every(v => v === 0)) e[1] = 3;
      const yPred = yTrue.map((y, i) => y - e[i]);
      const mse = e.reduce((s, v) => s + v * v, 0) / 3;
      const rmse = Math.sqrt(mse);
      const mae = e.reduce((s, v) => s + Math.abs(v), 0) / 3;
      const ask = pick(rng, ['mean_squared_error', 'root_mean_squared_error', 'mean_absolute_error']);
      const ansVal = ask === 'mean_squared_error' ? mse : ask === 'root_mean_squared_error' ? rmse : mae;
      const dist = numericDistractors(rng, ansVal, [mse, rmse, mae, mse * 3], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `What value is returned by:\n\`\`\`python\nfrom sklearn.metrics import ${ask}\n${ask}([${yTrue.join(', ')}], [${yPred.join(', ')}])\n\`\`\``,
        correct: fmt(ansVal, 2),
        distractors: dist,
        explanation: `Errors are [${e.join(', ')}]. MSE = ${fmt(mse, 2)}, RMSE = ${fmt(rmse, 2)}, MAE = ${fmt(mae, 2)}. Thus \`${ask}\` returns ${fmt(ansVal, 2)}.`
      });
    },
    // Family 3: Polynomial Regression Pipeline Construction (Medium)
    (rng, chapter) => {
      const deg = randInt(rng, 2, 7);
      const pName = pick(rng, ['poly_model', 'reg_pipe', 'curve_model', 'poly_reg']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which scikit-learn snippet cleanly builds and fits a degree-${deg} Polynomial Regression pipeline \`${pName}\` on \`(X_train, y_train)\`?`,
        correct: `\`${pName} = make_pipeline(PolynomialFeatures(degree=${deg}), LinearRegression()).fit(X_train, y_train)\``,
        distractors: [
          `\`${pName} = LinearRegression(degree=${deg}).fit(X_train, y_train)\``,
          `\`${pName} = PolynomialRegression(degree=${deg}).fit(X_train, y_train)\``,
          `\`${pName} = make_pipeline(LinearRegression(), PolynomialFeatures(degree=${deg})).fit(X_train, y_train)\``
        ],
        explanation: `Scikit-learn has no \`PolynomialRegression\` class and \`LinearRegression\` has no \`degree\` argument. Chain \`PolynomialFeatures(degree=${deg})\` BEFORE \`LinearRegression()\` inside a pipeline.`
      });
    },
    // Family 4: LinearRegression(fit_intercept=False) & 2D Reshape Debugging (Hard)
    (rng, chapter) => {
      const col = pick(rng, ['sqft', 'experience', 'temp_c', 'mileage', 'hours', 'ad_budget']);
      const target = pick(rng, ['price', 'salary', 'sales', 'score', 'yield']);
      const n = randInt(rng, 50, 500);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You have a ${n}-row DataFrame \`df\` and want to fit simple linear regression predicting \`'${target}'\` from single column \`'${col}'\` with NO intercept forced through the origin. Which code works without error?`,
        correct: `\`LinearRegression(fit_intercept=False).fit(df[['${col}']], df['${target}'])\``,
        distractors: [
          `\`LinearRegression(fit_intercept=False).fit(df['${col}'], df['${target}'])\``,
          `\`LinearRegression(intercept=0).fit(df[['${col}']], df['${target}'])\``,
          `\`LinearRegression(bias=False).fit(df['${col}'], df['${target}'])\``
        ],
        explanation: `Double brackets \`df[['${col}']]\` keep \`X\` 2D \`(${n}, 1)\`, and \`fit_intercept=False\` constrains the regression line through the origin.`
      });
    }
  ];

  // ---------- CH 3: Feature Engineering (Code) ----------
  const genCodeFeatEng = [
    // Family 1: PolynomialFeatures Output Shape in Python (Medium)
    (rng, chapter) => {
      const n = randInt(rng, 2, 40) * 50;
      const p = randInt(rng, 2, 8);
      const deg = pick(rng, [2, 3]);
      const bias = rng() < 0.5;
      const cols = comb(p + deg, deg) - (bias ? 0 : 1);
      const dist = numericDistractors(rng, cols, [
        comb(p + deg, deg) - (bias ? 1 : 0),
        p * deg,
        Math.pow(p, deg),
        p + 1
      ], v => `\`(${n}, ${Math.round(v)})\``, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `If \`X.shape == (${n}, ${p})\`, what is \`X_poly.shape\` after running:\n\`\`\`python\npoly = PolynomialFeatures(degree=${deg}, include_bias=${bias ? 'True' : 'False'})\nX_poly = poly.fit_transform(X)\n\`\`\``,
        correct: `\`(${n}, ${cols})\``,
        distractors: dist,
        explanation: `Rows remain ${n}, and columns equal C(${p}+${deg}, ${deg})${bias ? '' : ' - 1'} = ${cols}.`
      });
    },
    // Family 2: SimpleImputer Pipeline Without Leakage (Easy/Medium)
    (rng, chapter) => {
      const strat = pick(rng, ['median', 'mean', 'most_frequent']);
      const varN = pick(rng, ['imp', 'imputer', 'num_imp']);
      const nNan = randInt(rng, 5, 250);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `\`X_train\` and \`X_test\` contain ${nNan} missing values. Which snippet applies \`'${strat}'\` imputation cleanly without leaking test statistics?`,
        correct: `\`${varN} = SimpleImputer(strategy='${strat}'); X_tr = ${varN}.fit_transform(X_train); X_te = ${varN}.transform(X_test)\``,
        distractors: [
          `\`${varN} = SimpleImputer(strategy='${strat}'); X_tr = ${varN}.fit_transform(X_train); X_te = ${varN}.fit_transform(X_test)\``,
          `\`${varN} = SimpleImputer(method='${strat}'); X_tr = ${varN}.fit_transform(X_train)\``,
          `\`X_tr = X_train.impute('${strat}'); X_te = X_test.impute('${strat}')\``
        ],
        explanation: `\`SimpleImputer(strategy='${strat}')\` must be fit ONLY on \`X_train\` via \`.fit_transform(X_train)\` and then applied to \`X_test\` via \`.transform(X_test)\`.`
      });
    },
    // Family 3: ColumnTransformer Routing Syntax (Hard)
    (rng, chapter) => {
      const numCol = pick(rng, ['age', 'income', 'bmi', 'fare', 'mileage']);
      const catCol = pick(rng, ['city', 'gender', 'fuel_type', 'department', 'plan']);
      const rem = pick(rng, ['drop', 'passthrough']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Which \`ColumnTransformer\` snippet scales \`['${numCol}']\`, one-hot encodes \`['${catCol}']\`, and sets unmatched columns to \`'${rem}'\`?`,
        correct: `\`ColumnTransformer([('num', StandardScaler(), ['${numCol}']), ('cat', OneHotEncoder(), ['${catCol}'])], remainder='${rem}')\``,
        distractors: [
          `\`ColumnTransformer({'${numCol}': StandardScaler(), '${catCol}': OneHotEncoder()}, remainder='${rem}')\``,
          `\`ColumnTransformer([(StandardScaler(), ['${numCol}']), (OneHotEncoder(), ['${catCol}'])], other='${rem}')\``,
          `\`Pipeline([('num', StandardScaler(), ['${numCol}']), ('cat', OneHotEncoder(), ['${catCol}'])])\``
        ],
        explanation: `\`ColumnTransformer\` takes a list of 3-tuples \`(name, transformer, columns)\` plus the \`remainder='${rem}'\` argument.`
      });
    },
    // Family 4: Pandas Feature Creation & Log1p / Binning (Easy)
    (rng, chapter) => {
      const col = pick(rng, ['income', 'price', 'transaction_amt', 'views', 'revenue']);
      const task = pick(rng, ['log1p', 'ratio', 'datetime']);
      if (task === 'log1p') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Column \`df['${col}']\` is right-skewed and contains some exact \`0\` values. Which NumPy call safely applies a log transform without producing \`-inf\`?`,
          correct: `\`np.log1p(df['${col}'])\``,
          distractors: [
            `\`np.log(df['${col}'])\``,
            `\`np.log10(df['${col}'])\``,
            `\`np.exp(df['${col}'])\``
          ],
          explanation: `\`np.log1p(x)\` computes \`ln(1 + x)\`, so \`0\` maps cleanly to \`0.0\` instead of \`-inf\`.`
        });
      } else if (task === 'ratio') {
        const num = pick(rng, ['rooms', 'clicks', 'debt', 'sales']);
        const den = pick(rng, ['bedrooms', 'impressions', 'income', 'visits']);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `How do you engineer a safe ratio feature \`'${num}_per_${den}'\` in Pandas while avoiding division-by-zero when \`df['${den}']\` can be \`0\`?`,
          correct: `\`df['${num}_per_${den}'] = df['${num}'] / (df['${den}'] + 1e-6)\``,
          distractors: [
            `\`df['${num}_per_${den}'] = df['${num}'] // 0\``,
            `\`df.ratio('${num}', '${den}')\``,
            `\`StandardScaler().fit_transform(df['${num}'] / df['${den}'])\``
          ],
          explanation: `Adding a tiny epsilon \`1e-6\` (or masking zeros) prevents \`inf\`/\`NaN\` values when the denominator equals 0.`
        });
      } else {
        const dtCol = pick(rng, ['order_date', 'signup_time', 'trip_start', 'invoice_dt']);
        const part = pick(rng, ['dayofweek', 'month', 'hour', 'year']);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Given a Pandas datetime column \`df['${dtCol}']\`, how do you extract the \`${part}\` as a new numerical feature?`,
          correct: `\`df['${dtCol}'].dt.${part}\``,
          distractors: [
            `\`df['${dtCol}'].${part}()\``,
            `\`pd.extract_${part}(df['${dtCol}'])\``,
            `\`df['${dtCol}'].str.${part}\``
          ],
          explanation: `Pandas exposes datetime component accessors under \`.dt\`, e.g., \`df['${dtCol}'].dt.${part}\`.`
        });
      }
    }
  ];

  // ---------- CH 4: Encoding Categorical Variables (Code) ----------
  const genCodeEncoding = [
    // Family 1: pd.get_dummies Column Count Prediction (Easy/Medium)
    (rng, chapter) => {
      const numC = randInt(rng, 1, 18);
      const k1 = randInt(rng, 2, 14);
      const k2 = randInt(rng, 2, 12);
      const dropFirst = rng() < 0.5;
      const c1 = pick(rng, ['city', 'region', 'state', 'campus', 'country']);
      const c2 = pick(rng, ['plan', 'tier', 'payment', 'channel', 'device']);
      const ans = dropFirst ? numC + (k1 - 1) + (k2 - 1) : numC + k1 + k2;
      const dist = numericDistractors(rng, ans, [
        dropFirst ? numC + k1 + k2 : numC + (k1 - 1) + (k2 - 1),
        numC + 2,
        numC + k1 + k2 - 1,
        (k1 - 1) + (k2 - 1)
      ], v => String(Math.round(v)), false);
      return buildMcq(rng, {
        chapter,
        difficulty: dropFirst ? 'Medium' : 'Easy',
        text: `DataFrame \`df\` has ${numC} numeric columns plus \`'${c1}'\` (${k1} unique values) and \`'${c2}'\` (${k2} unique values). What is \`pd.get_dummies(df, drop_first=${dropFirst ? 'True' : 'False'}).shape[1]\`?`,
        correct: String(ans),
        distractors: dist,
        explanation: `${dropFirst ? `With drop_first=True: ${numC} + (${k1}-1) + (${k2}-1) = ${ans}` : `With drop_first=False: ${numC} + ${k1} + ${k2} = ${ans}`}.`
      });
    },
    // Family 2: OneHotEncoder Dense Array + Unseen Category Handling (Medium)
    (rng, chapter) => {
      const col = pick(rng, ['region', 'brand', 'category', 'channel', 'campus', 'tier']);
      const varN = pick(rng, ['ohe', 'enc', 'cat_encoder']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which \`OneHotEncoder\` setup returns a dense NumPy array (not a sparse matrix) and safely ignores unseen \`'${col}'\` values in \`X_test\`?`,
        correct: `\`${varN} = OneHotEncoder(sparse_output=False, handle_unknown='ignore')\``,
        distractors: [
          `\`${varN} = OneHotEncoder(dense=True, ignore_unknown=True)\``,
          `\`${varN} = OneHotEncoder(sparse_output=True, drop='first', handle_unknown='error')\``,
          `\`${varN} = OneHotEncoder(return_df=True, unknown='skip')\``
        ],
        explanation: `In modern scikit-learn, \`sparse_output=False\` returns a dense NumPy array and \`handle_unknown='ignore'\` prevents crashes on novel test categories.`
      });
    },
    // Family 3: OrdinalEncoder Explicit Rank Order (Medium/Hard)
    (rng, chapter) => {
      const scales = [
        ['Small', 'Medium', 'Large'],
        ['Low', 'Moderate', 'High'],
        ['Bronze', 'Silver', 'Gold', 'Platinum'],
        ['Freshman', 'Sophomore', 'Junior', 'Senior']
      ];
      const sc = pick(rng, scales);
      const col = pick(rng, ['level', 'tier', 'grade', 'size']);
      const listLiteral = `[${sc.map(s => `'${s}'`).join(', ')}]`;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You want \`OrdinalEncoder\` to map column \`'${col}'\` strictly in the order ${listLiteral} (0, 1, ...) instead of alphabetical order. Which initialization is correct?`,
        correct: `\`OrdinalEncoder(categories=[${listLiteral}])\``,
        distractors: [
          `\`OrdinalEncoder(order=${listLiteral})\``,
          `\`OrdinalEncoder(categories=${listLiteral})\``,
          `\`LabelEncoder(categories=[${listLiteral}])\``
        ],
        explanation: `\`OrdinalEncoder\` expects \`categories\` as a list of category lists (one inner list per encoded column): \`categories=[${listLiteral}]\`.`
      });
    },
    // Family 4: OneHotEncoder drop='first' + get_feature_names_out (Hard)
    (rng, chapter) => {
      const col = pick(rng, ['color', 'dept', 'status', 'mode', 'payment']);
      const k = randInt(rng, 3, 12);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `After fitting \`ohe = OneHotEncoder(drop='first', sparse_output=False).fit(df[['${col}']])\` on a column with ${k} unique categories, how many columns exist in \`ohe.transform(df[['${col}']])\` and how do you retrieve their names?`,
        correct: `${k - 1} columns; retrieve names via \`ohe.get_feature_names_out(['${col}'])\``,
        distractors: [
          `${k} columns; retrieve names via \`ohe.columns_\``,
          `${k - 1} columns; retrieve names via \`ohe.feature_names()\``,
          `${k + 1} columns; retrieve names via \`ohe.get_dummies_names()\``
        ],
        explanation: `\`drop='first'\` outputs K - 1 = ${k - 1} columns, and \`ohe.get_feature_names_out()\` returns the encoded column names.`
      });
    }
  ];

  // ---------- CH 5: Feature Scaling (Code) ----------
  const genCodeScaling = [
    // Family 1: Predicting MinMaxScaler / StandardScaler Python Output (Easy/Medium)
    (rng, chapter) => {
      const lo = randInt(rng, 0, 40);
      const step = pick(rng, [5, 10, 20, 25, 50]);
      const mid = lo + step;
      const hi = lo + 2 * step;
      const useStd = rng() < 0.5;
      if (!useStd) {
        const q = pick(rng, [lo, mid, hi]);
        const ans = (q - lo) / (hi - lo);
        const dist = numericDistractors(rng, ans, [1 - ans, q / hi, ans + 0.25, -1], v => fmt(v, 2));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `What value does \`scaler.transform([[${q}]])[0, 0]\` return after:\n\`\`\`python\nscaler = MinMaxScaler().fit([[${lo}], [${mid}], [${hi}]])\n\`\`\``,
          correct: fmt(ans, 2),
          distractors: dist,
          explanation: `\`MinMaxScaler\` learns min=${lo}, max=${hi}. Transforming ${q} gives (${q} - ${lo}) / (${hi} - ${lo}) = ${fmt(ans, 2)}.`
        });
      } else {
        const vals = [lo, mid, hi]; // symmetric around mid -> mean=mid, pop std = step * sqrt(2/3)
        // Use 4 symmetric values for exact clean integer std: [m-s, m-s, m+s, m+s] -> std = s!
        const m = randInt(rng, 20, 100);
        const s = pick(rng, [2, 4, 5, 10, 20]);
        const q = m + pick(rng, [-2, -1, 0, 1, 2]) * s;
        const z = (q - m) / s;
        const dist = numericDistractors(rng, z, [-z, (q - m) / (s * s), q / s, z + 1], v => fmt(v, 1));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `What does \`scaler.transform([[${q}]])[0, 0]\` output after:\n\`\`\`python\nscaler = StandardScaler().fit([[${m - s}], [${m - s}], [${m + s}], [${m + s}]])\n\`\`\``,
          correct: fmt(z, 1),
          distractors: dist,
          explanation: `The training column has mean = ${m} and population std = ${s}. Thus z = (${q} - ${m}) / ${s} = ${fmt(z, 1)}.`
        });
      }
    },
    // Family 2: Spotting Scaling Data Leakage in Code (Medium)
    (rng, chapter) => {
      const model = pick(rng, ['KNeighborsClassifier()', 'SVC()', 'LogisticRegression()', 'Ridge()', 'KMeans(n_clusters=3)']);
      const scaler = pick(rng, ['StandardScaler()', 'MinMaxScaler()', 'RobustScaler()']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which snippet uses \`${scaler}\` with \`${model}\` WITHOUT leaking test-set distribution statistics?`,
        correct: `\`pipe = make_pipeline(${scaler}, ${model}); pipe.fit(X_train, y_train)\``,
        distractors: [
          `\`X_s = ${scaler}.fit_transform(X); X_tr, X_te, y_tr, y_te = train_test_split(X_s, y)\``,
          `\`sc = ${scaler}; X_tr = sc.fit_transform(X_train); X_te = sc.fit_transform(X_test)\``,
          `\`sc = ${scaler}.fit(X_test); X_tr = sc.transform(X_train)\``
        ],
        explanation: `Fitting the scaler on all of \`X\` or calling \`.fit_transform(X_test)\` leaks test statistics. \`make_pipeline(${scaler}, ${model})\` fits the scaler strictly on training data.`
      });
    },
    // Family 3: Scaler Fitted Attributes & inverse_transform (Hard)
    (rng, chapter) => {
      const cases = [
        { scaler: 'StandardScaler', attr: 'mean_', desc: 'learned training mean of each feature' },
        { scaler: 'StandardScaler', attr: 'scale_', desc: 'learned training standard deviation of each feature' },
        { scaler: 'MinMaxScaler', attr: 'data_min_', desc: 'learned training minimum of each feature' },
        { scaler: 'MinMaxScaler', attr: 'data_max_', desc: 'learned training maximum of each feature' },
        { scaler: 'RobustScaler', attr: 'center_', desc: 'learned training median of each feature' },
        { scaler: 'RobustScaler', attr: 'scale_', desc: 'learned training interquartile range (IQR) of each feature' }
      ];
      const item = pick(rng, cases);
      const varN = pick(rng, ['sc', 'scaler', 'prep']);
      const allAttrs = ['mean_', 'scale_', 'data_min_', 'data_max_', 'center_', 'std_', 'iqr_'];
      const wrong = sampleUnique(rng, allAttrs.filter(a => a !== item.attr), 3);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `After fitting \`${varN} = ${item.scaler}().fit(X_train)\`, which attribute holds the ${item.desc}?`,
        correct: `\`${varN}.${item.attr}\``,
        distractors: wrong.map(a => `\`${varN}.${a}\``),
        explanation: `In scikit-learn, \`${item.scaler}\` exposes the ${item.desc} on \`${varN}.${item.attr}\`.`
      });
    },
    // Family 4: Custom Feature Range & Inverse Transform (Easy/Medium)
    (rng, chapter) => {
      const a = pick(rng, [-1, 0, -5, 10]);
      const b = a + pick(rng, [1, 2, 10, 100]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `How do you configure \`MinMaxScaler\` to rescale every feature into the interval \`[${a}, ${b}]\` instead of \`[0, 1]\`?`,
        correct: `\`MinMaxScaler(feature_range=(${a}, ${b}))\``,
        distractors: [
          `\`MinMaxScaler(min=${a}, max=${b})\``,
          `\`MinMaxScaler(bounds=(${a}, ${b}))\``,
          `\`MinMaxScaler(range=[${a}, ${b}])\``
        ],
        explanation: `\`MinMaxScaler\` accepts \`feature_range=(min, max)\`, here \`feature_range=(${a}, ${b})\`.`
      });
    }
  ];

  // ---------- CH 6: L1 and L2 regularization (Code) ----------
  const genCodeReg = [
    // Family 1: Ridge / Lasso / ElasticNet Instantiation (Easy)
    (rng, chapter) => {
      const alpha = pick(rng, [0.01, 0.1, 0.5, 1.0, 5.0, 10.0, 50.0]);
      const kind = pick(rng, ['Ridge', 'Lasso', 'ElasticNet']);
      const rho = pick(rng, [0.2, 0.3, 0.5, 0.7, 0.8]);
      if (kind === 'ElasticNet') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `How do you instantiate an ElasticNet model with penalty weight \`alpha=${alpha}\` and ${Math.round(rho * 100)}% L1 / ${Math.round((1 - rho) * 100)}% L2 mix?`,
          correct: `\`ElasticNet(alpha=${alpha}, l1_ratio=${rho})\``,
          distractors: [
            `\`ElasticNet(lambda_=${alpha}, l1_weight=${rho})\``,
            `\`ElasticNet(C=${alpha}, ratio=${rho})\``,
            `\`ElasticNet(alpha=${alpha}, l2_ratio=${rho})\``
          ],
          explanation: `\`ElasticNet\` uses \`alpha\` for total regularization strength and \`l1_ratio\` (0 = pure Ridge, 1 = pure Lasso) for the L1 share.`
        });
      }
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which scikit-learn snippet trains a ${kind === 'Ridge' ? 'Ridge (L2)' : 'Lasso (L1)'} regression model with regularization strength ${alpha}?`,
        correct: `\`${kind}(alpha=${alpha}).fit(X_train, y_train)\``,
        distractors: [
          `\`${kind}(C=${alpha}).fit(X_train, y_train)\``,
          `\`${kind}(lambda=${alpha}).fit(X_train, y_train)\``,
          `\`LinearRegression(penalty='${kind === 'Ridge' ? 'l2' : 'l1'}', alpha=${alpha}).fit(X_train, y_train)\``
        ],
        explanation: `Scikit-learn's \`${kind}\` uses the parameter \`alpha=${alpha}\` (not \`C\` or Python keyword \`lambda\`).`
      });
    },
    // Family 2: Counting Remaining / Eliminated Features in Lasso (Medium)
    (rng, chapter) => {
      const totalF = randInt(rng, 8, 40);
      const zeroF = randInt(rng, 2, totalF - 2);
      const keptF = totalF - zeroF;
      const askKept = rng() < 0.5;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A \`Lasso\` model fitted on ${totalF} standardized features sets ${zeroF} weights to \`0.0\` and keeps ${keptF} non-zero weights. What does \`np.sum(lasso.coef_ ${askKept ? '!= 0' : '== 0'})\` return?`,
        correct: `\`${askKept ? keptF : zeroF}\``,
        distractors: [
          `\`${askKept ? zeroF : keptF}\``,
          `\`${totalF}\``,
          `\`${fmt((askKept ? keptF : zeroF) / totalF, 2)}\``
        ],
        explanation: `\`lasso.coef_ ${askKept ? '!= 0' : '== 0'}\` is True for the ${askKept ? keptF + ' selected' : zeroF + ' eliminated'} features, so \`np.sum(...)\` returns \`${askKept ? keptF : zeroF}\`.`
      });
    },
    // Family 3: RidgeCV / LassoCV Automatic Alpha Tuning (Hard)
    (rng, chapter) => {
      const cls = pick(rng, ['RidgeCV', 'LassoCV']);
      const cv = pick(rng, [5, 10]);
      const alphas = pick(rng, ['[0.01, 0.1, 1.0, 10.0]', '[0.1, 1, 10, 100]', 'np.logspace(-3, 3, 20)']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `After running:\n\`\`\`python\nmodel = ${cls}(alphas=${alphas}, cv=${cv}).fit(X_train_scaled, y_train)\n\`\`\`\nWhich attribute stores the optimal cross-validated regularization parameter?`,
        correct: `\`model.alpha_\``,
        distractors: [
          `\`model.best_alpha_\``,
          `\`model.best_params_['alpha']\``,
          `\`model.lambda_\``
        ],
        explanation: `\`${cls}\` automatically selects the best alpha via ${cv}-fold CV and stores it in \`model.alpha_\`.`
      });
    },
    // Family 4: Scaling + Regularization Pipeline (Medium)
    (rng, chapter) => {
      const cls = pick(rng, ['Ridge', 'Lasso', 'ElasticNet']);
      const alpha = pick(rng, [0.05, 0.1, 0.5, 1.0, 10.0]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Features in \`X_train\` have wildly different scales (e.g., age 18–80 vs salary 30,000–250,000). What is the recommended scikit-learn pipeline for \`${cls}(alpha=${alpha})\`?`,
        correct: `\`make_pipeline(StandardScaler(), ${cls}(alpha=${alpha}))\``,
        distractors: [
          `\`make_pipeline(${cls}(alpha=${alpha}), StandardScaler())\``,
          `\`${cls}(alpha=${alpha}, normalize=True)\` (removed in scikit-learn >= 1.2)`,
          `\`${cls}(alpha=${alpha})\` directly without scaling because ${cls} is scale-invariant`
        ],
        explanation: `Regularization penalties depend on feature scales, and \`normalize=True\` was deprecated/removed in modern scikit-learn. Always place \`StandardScaler()\` BEFORE \`${cls}\` in a Pipeline.`
      });
    }
  ];

  // ---------- CH 7: Evaluating Classification model (Code) ----------
  const genCodeEvalClass = [
    // Family 1: confusion_matrix().ravel() Output Values (Medium)
    (rng, chapter) => {
      const tn = randInt(rng, 20, 95);
      const fp = randInt(rng, 2, 25);
      const fn = randInt(rng, 2, 25);
      const tp = randInt(rng, 15, 90);
      const ask = pick(rng, ['tn', 'fp', 'fn', 'tp']);
      const val = ask === 'tn' ? tn : ask === 'fp' ? fp : ask === 'fn' ? fn : tp;
      const dist = numericDistractors(rng, val, [tn, fp, fn, tp, tp + tn], v => String(Math.round(v)), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Given \`cm = confusion_matrix(y_test, y_pred)\` equals \`np.array([[${tn}, ${fp}], [${fn}, ${tp}]])\`, what value is assigned to \`${ask}\` after \`tn, fp, fn, tp = cm.ravel()\`?`,
        correct: String(val),
        distractors: dist,
        explanation: `Row 0 is Actual 0 \`[TN=${tn}, FP=${fp}]\` and Row 1 is Actual 1 \`[FN=${fn}, TP=${tp}]\`. Flattening gives \`tn=${tn}, fp=${fp}, fn=${fn}, tp=${tp}\`, so \`${ask} = ${val}\`.`
      });
    },
    // Family 2: Custom Probability Threshold Prediction (Medium/Hard)
    (rng, chapter) => {
      const t = pick(rng, [0.25, 0.3, 0.35, 0.4, 0.6, 0.65, 0.7, 0.75, 0.8]);
      const probs = Array.from({ length: 4 }, () => randInt(rng, 10, 95) / 100);
      const preds = probs.map(p => (p >= t ? 1 : 0));
      const invPreds = probs.map(p => (p >= 0.5 ? 1 : 0));
      const flipPreds = preds.map(v => 1 - v);
      const altPreds = probs.map(p => (p > t + 0.15 ? 1 : 0));
      const correctStr = `\`[${preds.join(', ')}]\``;
      const candidates = [
        `\`[${invPreds.join(', ')}]\``,
        `\`[${flipPreds.join(', ')}]\``,
        `\`[${altPreds.join(', ')}]\``,
        `\`[${probs.map(p => (p < t ? 1 : 0)).join(', ')}]\``,
        `\`[${probs.map(() => 1).join(', ')}]\``,
        `\`[${probs.map(() => 0).join(', ')}]\``
      ];
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Suppose \`probs = np.array([${probs.map(p => p.toFixed(2)).join(', ')}])\` holds \`model.predict_proba(X_test)[:, 1]\`. What does \`(probs >= ${t}).astype(int).tolist()\` output?`,
        correct: correctStr,
        distractors: candidates,
        explanation: `Each probability ≥ ${t} maps to \`1\` and < ${t} maps to \`0\`: [${probs.map(p => p.toFixed(2)).join(', ')}] → \`[${preds.join(', ')}]\`.`
      });
    },
    // Family 3: ROC-AUC & Multiclass Averaging Syntax (Hard)
    (rng, chapter) => {
      const avg = pick(rng, ['macro', 'weighted', 'micro']);
      const metric = pick(rng, ['f1_score', 'precision_score', 'recall_score']);
      const nClasses = randInt(rng, 3, 8);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `On a ${nClasses}-class classification problem, calling \`${metric}(y_test, y_pred)\` raises \`ValueError: Target is multiclass but average='binary'\`. How do you fix it using \`'${avg}'\` averaging?`,
        correct: `\`${metric}(y_test, y_pred, average='${avg}')\``,
        distractors: [
          `\`${metric}(y_test, y_pred, multiclass='${avg}')\``,
          `\`${metric}(y_test, y_pred, mode='${avg}')\``,
          `\`${metric}(y_test, y_pred, n_classes=${nClasses})\``
        ],
        explanation: `For multiclass targets, pass \`average='${avg}'\` to \`${metric}\`.`
      });
    },
    // Family 4: Proper roc_auc_score Call with predict_proba (Easy/Medium)
    (rng, chapter) => {
      const clfName = pick(rng, ['clf', 'model', 'rf', 'lr', 'gb_clf']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which line correctly computes binary ROC-AUC using continuous positive-class probabilities from fitted classifier \`${clfName}\`?`,
        correct: `\`roc_auc_score(y_test, ${clfName}.predict_proba(X_test)[:, 1])\``,
        distractors: [
          `\`roc_auc_score(y_test, ${clfName}.predict_proba(X_test))\``,
          `\`roc_auc_score(${clfName}.predict(X_test), y_test)\``,
          `\`roc_auc_score(y_test, ${clfName}.predict_proba(X_test)[:, 0])\``
        ],
        explanation: `Binary \`roc_auc_score\` requires \`(y_true, y_score)\` where \`y_score\` is the 1D positive-class probability vector \`predict_proba(X_test)[:, 1]\`.`
      });
    }
  ];

  // ---------- CH 8: Logistic Regression (Code) ----------
  const genCodeLogReg = [
    // Family 1: Regularization C Comparison in Code (Easy/Medium)
    (rng, chapter) => {
      const cLow = pick(rng, [0.001, 0.01, 0.05, 0.1]);
      const cHigh = pick(rng, [10, 50, 100, 1000]);
      const askStronger = rng() < 0.5;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Comparing \`m1 = LogisticRegression(C=${cLow})\` and \`m2 = LogisticRegression(C=${cHigh})\`, which model applies ${askStronger ? 'STRONGER' : 'WEAKER'} regularization?`,
        correct: askStronger ? `\`m1\` (\`C=${cLow}\`, smaller C = stronger penalty)` : `\`m2\` (\`C=${cHigh}\`, larger C = weaker penalty)`,
        distractors: [
          askStronger ? `\`m2\` (\`C=${cHigh}\`, larger C = stronger penalty)` : `\`m1\` (\`C=${cLow}\`, smaller C = weaker penalty)`,
          `Both apply identical regularization because \`C\` only sets iteration count`,
          `Neither uses regularization unless \`penalty='ridge'\` is specified`
        ],
        explanation: `In \`LogisticRegression\`, \`C = 1 / λ\`. Smaller \`C\` (${cLow}) gives stronger shrinkage; larger \`C\` (${cHigh}) relaxes regularization.`
      });
    },
    // Family 2: predict_proba Output Shape & Row Sum (Easy)
    (rng, chapter) => {
      const nTest = randInt(rng, 25, 600);
      const nClasses = pick(rng, [2, 3, 4, 5]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A \`LogisticRegression\` classifier trained on a ${nClasses}-class dataset runs \`P = model.predict_proba(X_test)\` where \`len(X_test) == ${nTest}\`. What are \`P.shape\` and \`P[0].sum()\`?`,
        correct: `\`P.shape == (${nTest}, ${nClasses})\` and \`P[0].sum() ≈ 1.0\``,
        distractors: [
          `\`P.shape == (${nTest},)\` and \`P[0].sum() ≈ ${nClasses}.0\``,
          `\`P.shape == (${nClasses}, ${nTest})\` and \`P[0].sum() ≈ 1.0\``,
          `\`P.shape == (${nTest}, 1)\` and \`P[0].sum() ≈ 0.5\``
        ],
        explanation: `\`predict_proba\` returns one probability column per class \`(${nTest}, ${nClasses})\`, and each row's class probabilities sum to \`1.0\`.`
      });
    },
    // Family 3: L1 Penalty Solver & ConvergenceWarning Fix (Hard)
    (rng, chapter) => {
      const cVal = pick(rng, [0.1, 0.5, 1.0, 2.0, 5.0]);
      const maxIt = pick(rng, [500, 1000, 2000]);
      const solver = pick(rng, ['liblinear', 'saga']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You want sparse L1-regularized Logistic Regression with \`C=${cVal}\` and \`max_iter=${maxIt}\` without raising a solver compatibility error. Which snippet is valid in scikit-learn?`,
        correct: `\`LogisticRegression(penalty='l1', solver='${solver}', C=${cVal}, max_iter=${maxIt})\``,
        distractors: [
          `\`LogisticRegression(penalty='l1', solver='lbfgs', C=${cVal}, max_iter=${maxIt})\``,
          `\`LogisticRegression(reg='lasso', alpha=${cVal}, max_iter=${maxIt})\``,
          `\`LogisticRegression(penalty='l1', solver='newton-cg', C=${cVal})\``
        ],
        explanation: `The default \`'lbfgs'\` and \`'newton-cg'\` solvers only support L2/None penalties. L1 requires \`solver='liblinear'\` or \`solver='saga'\`.`
      });
    },
    // Family 4: Handling Imbalanced Binary Targets with class_weight (Medium)
    (rng, chapter) => {
      const ratio = pick(rng, ['95:5', '98:2', '90:10', '99:1']);
      const maxIt = pick(rng, [500, 1000, 1500]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Your binary target has a severe ${ratio} class imbalance. Which \`LogisticRegression\` parameter automatically up-weights the minority class inversely proportional to class frequencies?`,
        correct: `\`LogisticRegression(class_weight='balanced', max_iter=${maxIt})\``,
        distractors: [
          `\`LogisticRegression(balance=True, max_iter=${maxIt})\``,
          `\`LogisticRegression(stratify='auto', max_iter=${maxIt})\``,
          `\`LogisticRegression(sample_weight='balanced', max_iter=${maxIt})\``
        ],
        explanation: `\`class_weight='balanced'\` sets weights to \`n_samples / (n_classes * np.bincount(y))\`, penalizing minority-class errors more heavily.`
      });
    }
  ];

  // ---------- CH 9: K -nearest neighbour (KNN) Classifier (Code) ----------
  const genCodeKNN = [
    // Family 1: Manhattan vs Euclidean Metric Parameterization (Easy)
    (rng, chapter) => {
      const k = randInt(rng, 1, 35) * 2 - 1;
      const isMan = rng() < 0.5;
      const varN = pick(rng, ['knn', 'clf', 'model', 'knn_clf']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which line instantiates \`${varN}\` as a ${k}-neighbor KNN classifier using ${isMan ? 'Manhattan (L₁)' : 'Euclidean (L₂)'} distance?`,
        correct: isMan
          ? `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, p=1)\``
          : `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, p=2)\``,
        distractors: [
          isMan ? `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, p=2)\`` : `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, p=1)\``,
          `\`${varN} = KNeighborsClassifier(k=${k}, metric='${isMan ? 'l1' : 'l2'}')\``,
          `\`${varN} = KNNClassifier(neighbors=${k}, p=${isMan ? 1 : 2})\``
        ],
        explanation: `Default metric is \`'minkowski'\`: \`p=1\` gives Manhattan distance and \`p=2\` gives Euclidean distance.`
      });
    },
    // Family 2: Scaling + KNN Pipeline for K-Tuning Loop (Medium)
    (rng, chapter) => {
      const kMax = randInt(rng, 7, 35) * 2 + 1;
      const cv = pick(rng, [3, 5, 8, 10]);
      const scaler = pick(rng, ['StandardScaler()', 'MinMaxScaler()', 'RobustScaler()']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which loop properly tunes odd \`k\` values from 1 to ${kMax} with \`${scaler}\`, ${cv}-fold CV, and NO scaling leakage?`,
        correct: `\`[cross_val_score(make_pipeline(${scaler}, KNeighborsClassifier(n_neighbors=k)), X_train, y_train, cv=${cv}).mean() for k in range(1, ${kMax + 1}, 2)]\``,
        distractors: [
          `\`[KNeighborsClassifier(n_neighbors=k).fit(X_test, y_test).score(X_test, y_test) for k in range(1, ${kMax + 1}, 2)]\``,
          `\`[cross_val_score(KNeighborsClassifier(k=k), X_train, y_train, cv=${cv}) for k in range(1, ${kMax + 1})]\``,
          `\`[make_pipeline(KNeighborsClassifier(n_neighbors=k), ${scaler}).fit(X_train, y_train) for k in range(1, ${kMax + 1}, 2)]\``
        ],
        explanation: `Placing \`${scaler}\` BEFORE \`KNeighborsClassifier(n_neighbors=k)\` inside \`make_pipeline\` ensures each of the ${cv} CV folds fits its scaler strictly on training folds.`
      });
    },
    // Family 3: Querying kneighbors() Output Shapes (Hard)
    (rng, chapter) => {
      const k = randInt(rng, 2, 25);
      const nQuery = randInt(rng, 4, 250);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `After fitting \`knn = KNeighborsClassifier(n_neighbors=${k}).fit(X_train, y_train)\`, you call \`dists, idxs = knn.kneighbors(X_new)\` where \`len(X_new) == ${nQuery}\`. What are the shapes of \`dists\` and \`idxs\`?`,
        correct: `Both have shape \`(${nQuery}, ${k})\``,
        distractors: [
          `Both have shape \`(${k}, ${nQuery})\``,
          `\`dists\` has shape \`(${nQuery},)\` and \`idxs\` has shape \`(${k},)\``,
          `Both have shape \`(${nQuery}, 1)\``
        ],
        explanation: `For each of the ${nQuery} query rows, \`.kneighbors()\` returns the ${k} nearest distances and their ${k} training indices: shape \`(${nQuery}, ${k})\`.`
      });
    },
    // Family 4: KNeighborsRegressor Output Prediction in Python (Medium)
    (rng, chapter) => {
      const ys = [randInt(rng, 10, 90), randInt(rng, 10, 90), randInt(rng, 10, 90), randInt(rng, 10, 90)];
      const mean = ys.reduce((a, b) => a + b, 0) / 4;
      const dist = numericDistractors(rng, mean, [
        Math.max(...ys),
        Math.min(...ys),
        (ys[0] + ys[1]) / 2,
        mean + 5
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A \`KNeighborsRegressor(n_neighbors=4, weights='uniform')\` finds 4 nearest training targets \`[${ys.join(', ')}]\` for query point \`x_new\`. What value does \`reg.predict([x_new])[0]\` return?`,
        correct: fmt(mean, 2),
        distractors: dist,
        explanation: `With \`weights='uniform'\`, \`KNeighborsRegressor\` returns the arithmetic mean of the 4 nearest targets: (${ys.join(' + ')})/4 = ${fmt(mean, 2)}.`
      });
    }
  ];

  // ---------- CH 10: Decision Tree Classifier (Code) ----------
  const genCodeTree = [
    // Family 1: Pre-Pruning Hyperparameter Configuration (Easy)
    (rng, chapter) => {
      const md = randInt(rng, 2, 12);
      const msl = randInt(rng, 2, 20);
      const crit = pick(rng, ['gini', 'entropy', 'log_loss']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which line builds a Decision Tree Classifier using \`'${crit}'\`, maximum depth ${md}, and at least ${msl} samples per leaf?`,
        correct: `\`DecisionTreeClassifier(criterion='${crit}', max_depth=${md}, min_samples_leaf=${msl}, random_state=42)\``,
        distractors: [
          `\`DecisionTreeClassifier(metric='${crit}', depth=${md}, min_leaf=${msl})\``,
          `\`DecisionTreeClassifier(criterion='${crit}', max_depth=${md}, min_samples_split=${msl})\``,
          `\`DecisionTreeClassifier(loss='${crit}', max_levels=${md}, leaf_size=${msl})\``
        ],
        explanation: `\`criterion='${crit}'\`, \`max_depth=${md}\`, and \`min_samples_leaf=${msl}\` are the exact scikit-learn pre-pruning parameters.`
      });
    },
    // Family 2: Extracting Top Feature Importance in Python (Medium)
    (rng, chapter) => {
      const feats = sampleUnique(rng, ['Age', 'Income', 'Fare', 'CreditScore', 'Tenure', 'BMI', 'Glucose'], 4);
      const raw = [randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 35, 60)];
      const sum = raw.reduce((a, b) => a + b, 0);
      const imps = raw.map(v => Number((v / sum).toFixed(2)));
      const maxIdx = imps.indexOf(Math.max(...imps));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A fitted tree on columns \`cols = ${JSON.stringify(feats)}\` has \`clf.feature_importances_ = np.array([${imps.join(', ')}])\`. What does \`cols[np.argmax(clf.feature_importances_)]\` return?`,
        correct: `\`'${feats[maxIdx]}'\``,
        distractors: feats.filter((_, i) => i !== maxIdx).map(f => `\`'${f}'\``),
        explanation: `\`np.argmax\` returns index ${maxIdx} (importance ${imps[maxIdx]}), corresponding to \`'${feats[maxIdx]}'\`.`
      });
    },
    // Family 3: Visualizing & Inspecting Tree Depth/Leaves (Easy/Medium)
    (rng, chapter) => {
      const ask = pick(rng, ['depth', 'leaves', 'plot']);
      if (ask === 'depth') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `After fitting \`tree_clf = DecisionTreeClassifier().fit(X_train, y_train)\`, which method returns the actual depth reached by the fitted tree?`,
          correct: `\`tree_clf.get_depth()\``,
          distractors: [`\`tree_clf.depth_\``, `\`tree_clf.max_depth\``, `\`len(tree_clf.tree_)\``],
          explanation: `Call \`tree_clf.get_depth()\` to inspect the fitted depth (\`max_depth\` is just the constructor hyperparameter, often \`None\`).`
        });
      } else if (ask === 'leaves') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `After fitting \`tree_clf\`, how do you check the total number of terminal leaf nodes?`,
          correct: `\`tree_clf.get_n_leaves()\``,
          distractors: [`\`tree_clf.n_leaves_\``, `\`tree_clf.count_leaves()\``, `\`tree_clf.max_leaf_nodes\``],
          explanation: `\`tree_clf.get_n_leaves()\` returns the exact number of leaves in the trained decision tree.`
        });
      } else {
        const md = randInt(rng, 2, 5);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Which function from \`sklearn.tree\` renders a fitted Decision Tree directly onto a Matplotlib figure up to depth ${md}?`,
          correct: `\`plot_tree(tree_clf, max_depth=${md}, feature_names=X.columns, filled=True)\``,
          distractors: [
            `\`tree_clf.plot(max_depth=${md}, filled=True)\``,
            `\`draw_tree(tree_clf, depth=${md})\``,
            `\`plt.tree(tree_clf, max_depth=${md})\``
          ],
          explanation: `\`from sklearn.tree import plot_tree\` plots the tree directly on the active Matplotlib axes.`
        });
      }
    },
    // Family 4: Cost-Complexity Pruning (ccp_alpha) (Hard)
    (rng, chapter) => {
      const alpha = pick(rng, [0.005, 0.01, 0.02, 0.05, 0.1]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `How do you compute candidate post-pruning alphas and then fit a cost-complexity pruned Decision Tree with \`ccp_alpha=${alpha}\`?`,
        correct: `\`path = DecisionTreeClassifier().cost_complexity_pruning_path(X_train, y_train); clf = DecisionTreeClassifier(ccp_alpha=${alpha}).fit(X_train, y_train)\``,
        distractors: [
          `\`clf = DecisionTreeClassifier(prune_alpha=${alpha}).fit(X_train, y_train)\``,
          `\`clf = DecisionTreeClassifier(alpha=${alpha}, penalty='l1').fit(X_train, y_train)\``,
          `\`clf = DecisionTreeClassifier().post_prune(alpha=${alpha})\``
        ],
        explanation: `Scikit-learn implements minimal cost-complexity pruning via \`.cost_complexity_pruning_path(X, y)\` and the \`ccp_alpha\` parameter.`
      });
    }
  ];

  // ---------- CH 11: Voting Classifier (Code) ----------
  const genCodeVoting = [
    // Family 1: Weighted Soft/Hard Voting Classifier Setup (Easy/Medium)
    (rng, chapter) => {
      const w1 = randInt(rng, 1, 9);
      const w2 = randInt(rng, 1, 9);
      const w3 = randInt(rng, 1, 9);
      const mode = pick(rng, ['soft', 'hard']);
      const names = sampleUnique(rng, ['lr', 'rf', 'knn', 'svc', 'dt', 'gb'], 3);
      return buildMcq(rng, {
        chapter,
        difficulty: mode === 'hard' ? 'Easy' : 'Medium',
        text: `Which snippet builds a \`'${mode}'\` \`VotingClassifier\` combining \`${names[0]}\`, \`${names[1]}\`, and \`${names[2]}\` with estimator weights \`[${w1}, ${w2}, ${w3}]\`?`,
        correct: `\`VotingClassifier(estimators=[('${names[0]}', ${names[0]}), ('${names[1]}', ${names[1]}), ('${names[2]}', ${names[2]})], voting='${mode}', weights=[${w1}, ${w2}, ${w3}])\``,
        distractors: [
          `\`VotingClassifier(estimators=[${names[0]}, ${names[1]}, ${names[2]}], voting='${mode}', weights=[${w1}, ${w2}, ${w3}])\``,
          `\`VotingClassifier(estimators=[('${names[0]}', ${names[0]}), ('${names[1]}', ${names[1]}), ('${names[2]}', ${names[2]})], mode='${mode}', coef=[${w1}, ${w2}, ${w3}])\``,
          `\`VotingClassifier(models={'${names[0]}': ${names[0]}, '${names[1]}': ${names[1]}, '${names[2]}': ${names[2]}}, weights=[${w1}, ${w2}, ${w3}])\``
        ],
        explanation: `\`estimators\` must be a list of \`(name, estimator)\` tuples, \`voting='${mode}'\`, and \`weights=[${w1}, ${w2}, ${w3}]\`.`
      });
    },
    // Family 2: Predicting Soft-Voting predict_proba Output in Python (Medium)
    (rng, chapter) => {
      const p1 = randInt(rng, 10, 95) / 100;
      const p2 = randInt(rng, 10, 95) / 100;
      const p3 = randInt(rng, 10, 95) / 100;
      const avg = (p1 + p2 + p3) / 3;
      const dist = numericDistractors(rng, avg, [1 - avg, Math.max(p1, p2, p3), (p1 + p2) / 2, Math.min(0.99, avg + 0.14)], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `In a 3-model equal-weight \`VotingClassifier(..., voting='soft')\`, the 3 estimators return \`predict_proba(x)[:, 1]\` values \`[${p1.toFixed(2)}, ${p2.toFixed(2)}, ${p3.toFixed(2)}]\`. What does \`vc.predict_proba(x)[0, 1]\` return?`,
        correct: fmtFixed(avg, 3),
        distractors: dist,
        explanation: `Equal-weight soft voting averages the class-1 probabilities: (${p1.toFixed(2)} + ${p2.toFixed(2)} + ${p3.toFixed(2)}) / 3 = ${fmtFixed(avg, 3)}.`
      });
    },
    // Family 3: Fixing SVC in Soft Voting & Inspecting named_estimators_ (Hard)
    (rng, chapter) => {
      const cVal = pick(rng, [0.1, 0.5, 1, 2, 5, 10, 20, 50, 100]);
      const gVal = pick(rng, ["'scale'", "'auto'", '0.01', '0.1', '1.0']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You include an RBF \`SVC(C=${cVal}, gamma=${gVal})\` inside \`VotingClassifier(..., voting='soft')\`. Which initialization avoids \`AttributeError: predict_proba is not available\`?`,
        correct: `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal}, probability=True)\``,
        distractors: [
          `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal})\``,
          `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal}, soft=True)\``,
          `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal}, predict_proba=True)\``
        ],
        explanation: `Setting \`probability=True\` enables Platt scaling on \`SVC\` so \`.predict_proba()\` works inside soft voting.`
      });
    },
    // Family 4: VotingRegressor Output Prediction in Python (Easy/Medium)
    (rng, chapter) => {
      const y1 = randInt(rng, 20, 150);
      const y2 = randInt(rng, 20, 150);
      const y3 = randInt(rng, 20, 150);
      const avg = (y1 + y2 + y3) / 3;
      const dist = numericDistractors(rng, avg, [
        Math.max(y1, y2, y3),
        Math.min(y1, y2, y3),
        (y1 + y2) / 2,
        y1 + y2 + y3
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Three regression models inside an equal-weight \`VotingRegressor\` predict \`[${y1}, ${y2}, ${y3}]\` for a test row. What does \`vr.predict(X_row)[0]\` output?`,
        correct: fmt(avg, 2),
        distractors: dist,
        explanation: `\`VotingRegressor\` averages the base regressor predictions: (${y1} + ${y2} + ${y3}) / 3 = ${fmt(avg, 2)}.`
      });
    }
  ];

  // ---------- CH 12: Bootstrap (Code) ----------
  const genCodeBootstrap = [
    // Family 1: Bootstrap Sampling in Pandas / NumPy / Sklearn (Easy)
    (rng, chapter) => {
      const n = randInt(rng, 50, 1000);
      const rs = randInt(rng, 1, 999);
      const lib = pick(rng, ['pandas', 'numpy', 'sklearn']);
      if (lib === 'pandas') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Given a ${n}-row Pandas DataFrame \`df\`, which line draws a reproducible bootstrap resample of the same size?`,
          correct: `\`df.sample(n=len(df), replace=True, random_state=${rs})\``,
          distractors: [
            `\`df.sample(n=len(df), replace=False, random_state=${rs})\``,
            `\`df.bootstrap(n=${n}, seed=${rs})\``,
            `\`df.iloc[:${n}].shuffle(random_state=${rs})\``
          ],
          explanation: `A bootstrap sample has size \`len(df)\` drawn WITH replacement (\`replace=True\`).`
        });
      } else if (lib === 'numpy') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Given 1D NumPy array \`arr\` of length ${n}, how do you draw one bootstrap sample using \`np.random.choice\`?`,
          correct: `\`np.random.choice(arr, size=len(arr), replace=True)\``,
          distractors: [
            `\`np.random.choice(arr, size=len(arr), replace=False)\``,
            `\`np.random.permutation(arr)\``,
            `\`np.random.shuffle(arr)\``
          ],
          explanation: `\`replace=True\` enables sampling with replacement; \`permutation\` and \`shuffle\` only reorder without replacement.`
        });
      } else {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `How do you draw a paired bootstrap resample of \`(X, y)\` (length ${n}) using \`sklearn.utils.resample\`?`,
          correct: `\`X_b, y_b = resample(X, y, replace=True, n_samples=len(X), random_state=${rs})\``,
          distractors: [
            `\`X_b = resample(X, random_state=${rs}); y_b = resample(y, random_state=${rs + 1})\``,
            `\`X_b, y_b = resample(X, y, replace=False, random_state=${rs})\``,
            `\`X_b, y_b = train_test_split(X, y, bootstrap=True)\``
          ],
          explanation: `Passing \`(X, y)\` together into \`resample(X, y, replace=True, ...)\` guarantees matching indices remain aligned.`
        });
      }
    },
    // Family 2: Computing Bootstrap Confidence Interval with np.percentile (Medium)
    (rng, chapter) => {
      const conf = pick(rng, [80, 90, 95, 98, 99]);
      const low = (100 - conf) / 2;
      const high = 100 - low;
      const stat = pick(rng, ['boot_means', 'boot_medians', 'boot_r2s', 'boot_slopes']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Array \`${stat}\` stores 2,000 bootstrap estimates. Which NumPy call computes the ${conf}% Percentile Bootstrap Confidence Interval?`,
        correct: `\`np.percentile(${stat}, [${fmt(low, 1)}, ${fmt(high, 1)}])\``,
        distractors: [
          `\`np.percentile(${stat}, [${100 - conf}, ${conf}])\``,
          `\`np.percentile(${stat}, [0, ${conf}])\``,
          `\`np.quantile(${stat}, [${fmt(low, 1)}, ${fmt(high, 1)}])\``
        ],
        explanation: `\`np.percentile\` uses 0–100 scale (whereas \`np.quantile\` uses 0–1). A two-sided ${conf}% CI uses \`[${fmt(low, 1)}, ${fmt(high, 1)}]\`.`
      });
    },
    // Family 3: Extracting Out-of-Bag Indices in Python (Hard)
    (rng, chapter) => {
      const n = randInt(rng, 20, 500);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You generated bootstrap row indices \`boot_idx = np.random.choice(${n}, size=${n}, replace=True)\`. Which expression returns the sorted array of Out-of-Bag (OOB) row indices?`,
        correct: `\`np.setdiff1d(np.arange(${n}), boot_idx)\``,
        distractors: [
          `\`np.intersect1d(np.arange(${n}), boot_idx)\``,
          `\`np.unique(boot_idx)\``,
          `\`np.arange(${n}) - boot_idx\``
        ],
        explanation: `\`np.setdiff1d(all_indices, boot_idx)\` returns the unique sorted indices in \`0..${n - 1}\` that never appeared in \`boot_idx\`.`
      });
    },
    // Family 4: Bootstrap Standard Error Calculation (Medium)
    (rng, chapter) => {
      const b = pick(rng, [500, 1000, 2000, 5000]);
      const arr = pick(rng, ['boot_stats', 'replicates', 'boot_medians']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `\`${arr}\` contains ${b} bootstrap replicates of a statistic. Which line computes the unbiased sample bootstrap standard error?`,
        correct: `\`np.std(${arr}, ddof=1)\``,
        distractors: [
          `\`np.std(${arr}) / np.sqrt(${b})\``,
          `\`np.var(${arr}) / ${b}\``,
          `\`np.mean(${arr}) / np.sqrt(${b})\``
        ],
        explanation: `The bootstrap standard error is simply the standard deviation of the B bootstrap replicates (\`np.std(..., ddof=1)\`), NOT divided by √B!`
      });
    }
  ];

  // ---------- CH 13: Bagging and Random Forest (Code) ----------
  const genCodeRF = [
    // Family 1: RandomForestClassifier Full Configuration (Easy)
    (rng, chapter) => {
      const nEst = randInt(rng, 2, 20) * 25;
      const maxF = pick(rng, ['sqrt', 'log2']);
      const md = randInt(rng, 3, 25);
      const rs = randInt(rng, 0, 99);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which line instantiates a Random Forest Classifier with ${nEst} trees, \`max_features='${maxF}'\`, \`max_depth=${md}\`, \`random_state=${rs}\`, OOB scoring enabled, and parallel execution?`,
        correct: `\`RandomForestClassifier(n_estimators=${nEst}, max_features='${maxF}', max_depth=${md}, oob_score=True, n_jobs=-1, random_state=${rs})\``,
        distractors: [
          `\`RandomForestClassifier(n_trees=${nEst}, features='${maxF}', depth=${md}, oob=True)\``,
          `\`RandomForestClassifier(n_estimators=${nEst}, max_features='${maxF}', bootstrap=False, oob_score=True)\``,
          `\`BaggingClassifier(n_estimators=${nEst}, max_features='${maxF}', max_depth=${md})\``
        ],
        explanation: `\`n_estimators\`, \`max_features\`, \`max_depth\`, \`oob_score=True\`, and \`n_jobs=-1\` are the exact scikit-learn arguments (note \`oob_score=True\` requires \`bootstrap=True\`).`
      });
    },
    // Family 2: BaggingClassifier Custom Base Estimator (Medium)
    (rng, chapter) => {
      const nEst = randInt(rng, 2, 20) * 10;
      const maxSamp = pick(rng, [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]);
      const base = pick(rng, ['DecisionTreeClassifier()', 'DecisionTreeClassifier(max_depth=5)', 'KNeighborsClassifier(n_neighbors=5)', 'LogisticRegression()']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `In modern scikit-learn (>= 1.2), how do you build a \`BaggingClassifier\` wrapping ${nEst} copies of \`${base}\` each trained on ${Math.round(maxSamp * 100)}% bootstrap samples?`,
        correct: `\`BaggingClassifier(estimator=${base}, n_estimators=${nEst}, max_samples=${maxSamp}, bootstrap=True)\``,
        distractors: [
          `\`BaggingClassifier(model=${base}, n_models=${nEst}, sample_frac=${maxSamp})\``,
          `\`BaggingClassifier(estimator=${base}, n_estimators=${nEst}, bootstrap=False)\``,
          `\`RandomForestClassifier(estimator=${base}, n_estimators=${nEst})\``
        ],
        explanation: `Scikit-learn uses \`estimator=\` (replacing older \`base_estimator=\`), \`n_estimators=${nEst}\`, and \`max_samples=${maxSamp}\`.`
      });
    },
    // Family 3: Inspecting Individual Trees & estimators_ Length (Hard)
    (rng, chapter) => {
      const nEst = randInt(rng, 2, 30) * 10;
      const idx = randInt(rng, 0, nEst - 1);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `After fitting \`rf = RandomForestClassifier(n_estimators=${nEst}).fit(X_train, y_train)\`, how do you access the fitted \`DecisionTreeClassifier\` at index ${idx} inside the forest?`,
        correct: `\`rf.estimators_[${idx}]\``,
        distractors: [
          `\`rf.trees_[${idx}]\``,
          `\`rf.get_tree(${idx})\``,
          `\`rf.forest_[${idx}]\``
        ],
        explanation: `A fitted \`RandomForestClassifier\` stores all ${nEst} trained decision trees in \`rf.estimators_\`.`
      });
    },
    // Family 4: Feature Importance Array Sum & Top Feature Extraction (Medium)
    (rng, chapter) => {
      const feats = sampleUnique(rng, ['Income', 'Age', 'CreditScore', 'Tenure', 'Balance', 'NumProducts', 'Salary', 'DebtRatio'], 4);
      const raw = [randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 40, 75)];
      const sum = raw.reduce((a, b) => a + b, 0);
      const imps = raw.map(v => Number((v / sum).toFixed(2)));
      const maxIdx = imps.indexOf(Math.max(...imps));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A Random Forest trained on \`cols = ${JSON.stringify(feats)}\` yields \`rf.feature_importances_ = np.array([${imps.join(', ')}])\`. What does \`cols[np.argmax(rf.feature_importances_)]\` evaluate to?`,
        correct: `\`'${feats[maxIdx]}'\``,
        distractors: feats.filter((_, i) => i !== maxIdx).map(f => `\`'${f}'\``),
        explanation: `Index ${maxIdx} has the largest importance (${imps[maxIdx]}), which maps to \`'${feats[maxIdx]}'\`.`
      });
    }
  ];

  // ---------- CH 14: Support Vector Machine (Code) ----------
  const genCodeSVM = [
    // Family 1: SVC Kernel Configuration (Easy)
    (rng, chapter) => {
      const c = pick(rng, [0.1, 1, 5, 10, 50, 100]);
      const kernel = pick(rng, ['rbf', 'poly', 'linear']);
      if (kernel === 'poly') {
        const deg = randInt(rng, 2, 5);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Which line instantiates an SVM classifier with a degree-${deg} polynomial kernel and \`C=${c}\`?`,
          correct: `\`SVC(kernel='poly', degree=${deg}, C=${c})\``,
          distractors: [
            `\`SVC(kernel='polynomial', deg=${deg}, C=${c})\``,
            `\`SVC(kernel='rbf', degree=${deg}, C=${c})\``,
            `\`LinearSVC(degree=${deg}, C=${c})\``
          ],
          explanation: `Polynomial kernel uses \`kernel='poly'\` and \`degree=${deg}\` in \`SVC\`.`
        });
      } else if (kernel === 'rbf') {
        const g = pick(rng, [0.01, 0.1, 1.0, 'scale', 'auto']);
        const gLit = typeof g === 'string' ? `'${g}'` : String(g);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Which line builds an RBF-kernel SVM with \`C=${c}\` and \`gamma=${gLit}\`?`,
          correct: `\`SVC(kernel='rbf', C=${c}, gamma=${gLit})\``,
          distractors: [
            `\`SVC(kernel='gaussian', C=${c}, sigma=${gLit})\``,
            `\`SVC(kernel='rbf', alpha=${c}, gamma=${gLit})\``,
            `\`SVR(kernel='rbf', C=${c}, gamma=${gLit})\``
          ],
          explanation: `\`SVC\` (classification) uses \`kernel='rbf'\`, \`C=${c}\`, and \`gamma=${gLit}\` (\`SVR\` is for regression).`
        });
      } else {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Which code fits a linear-kernel Support Vector Classifier with \`C=${c}\`?`,
          correct: `\`SVC(kernel='linear', C=${c}).fit(X_train_s, y_train)\``,
          distractors: [
            `\`SVC(kernel='ols', C=${c}).fit(X_train_s, y_train)\``,
            `\`SVC(linear=True, C=${c}).fit(X_train_s, y_train)\``,
            `\`SVR(kernel='linear', C=${c}).fit(X_train_s, y_train)\``
          ],
          explanation: `Use \`SVC(kernel='linear', C=${c})\` (or \`LinearSVC(C=${c})\` for large linear problems).`
        });
      }
    },
    // Family 2: Mandatory StandardScaler + SVC Pipeline (Medium)
    (rng, chapter) => {
      const c = pick(rng, [0.5, 1, 10, 50]);
      const g = pick(rng, [0.01, 0.1, 'scale']);
      const gLit = typeof g === 'string' ? `'${g}'` : String(g);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `What is the best-practice scikit-learn pipeline to train an RBF SVM (\`C=${c}, gamma=${gLit}\`) on unscaled numeric features?`,
        correct: `\`make_pipeline(StandardScaler(), SVC(kernel='rbf', C=${c}, gamma=${gLit}))\``,
        distractors: [
          `\`make_pipeline(SVC(kernel='rbf', C=${c}, gamma=${gLit}), StandardScaler())\``,
          `\`SVC(kernel='rbf', C=${c}, gamma=${gLit}, normalize=True)\``,
          `\`SVC(kernel='rbf', C=${c}, gamma=${gLit})\` without scaling because RBF ignores magnitudes`
        ],
        explanation: `RBF SVM computes Euclidean distances \`||x - x'||²\`, so scaling features via \`StandardScaler()\` inside a Pipeline is essential.`
      });
    },
    // Family 3: Inspecting n_support_ and decision_function (Hard)
    (rng, chapter) => {
      const s0 = randInt(rng, 8, 60);
      const s1 = randInt(rng, 8, 60);
      const tot = s0 + s1;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A binary \`SVC\` reports \`svc.n_support_ == array([${s0}, ${s1}])\`. How many rows are in \`svc.support_vectors_\`?`,
        correct: `${tot} rows (${s0} from class 0 + ${s1} from class 1)`,
        distractors: [
          `2 rows (one per class)`,
          `${Math.max(s0, s1)} rows`,
          `${Math.abs(s0 - s1)} rows`
        ],
        explanation: `\`svc.n_support_\` gives the number of support vectors per class, so \`svc.support_vectors_.shape[0] == ${s0} + ${s1} = ${tot}\`.`
      });
    },
    // Family 4: decision_function Sign vs predict (Medium)
    (rng, chapter) => {
      const scores = [randInt(rng, -5, -1) / 2, randInt(rng, 1, 6) / 2, randInt(rng, -4, -1) / 2, randInt(rng, 1, 5) / 2];
      const preds = scores.map(s => (s > 0 ? 1 : 0));
      const inv = preds.map(v => 1 - v);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `For a binary \`SVC\` (classes \`0\` and \`1\`), \`svc.decision_function(X_new)\` returns \`[${scores.map(s => fmt(s, 1)).join(', ')}]\`. What does \`svc.predict(X_new).tolist()\` return?`,
        correct: `\`[${preds.join(', ')}]\``,
        distractors: [
          `\`[${inv.join(', ')}]\``,
          `\`[1, 1, 1, 1]\``,
          `\`[0, 0, 0, 0]\``
        ],
        explanation: `Positive decision scores (> 0) predict class \`1\` and negative scores (< 0) predict class \`0\`: \`[${preds.join(', ')}]\`.`
      });
    }
  ];

  // ---------- CH 15: Cross Validation (Code) ----------
  const genCodeCV = [
    // Family 1: cross_val_score Output Mean Calculation (Easy)
    (rng, chapter) => {
      const scores = [
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100
      ];
      const mean = scores.reduce((a, b) => a + b, 0) / 5;
      const dist = numericDistractors(rng, mean, [
        Math.max(...scores),
        Math.min(...scores),
        (scores[0] + scores[4]) / 2,
        Math.min(0.99, mean + 0.06)
      ], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `\`scores = cross_val_score(clf, X_train, y_train, cv=5)\` returns \`np.array([${scores.map(s => s.toFixed(2)).join(', ')}])\`. What does \`scores.mean()\` evaluate to?`,
        correct: fmtFixed(mean, 3),
        distractors: dist,
        explanation: `Average the 5 fold validation scores: (${scores.map(s => s.toFixed(2)).join(' + ')}) / 5 = ${fmtFixed(mean, 3)}.`
      });
    },
    // Family 2: GridSearchCV Pipeline Double-Underscore Syntax & Fit Count (Hard)
    (rng, chapter) => {
      if (rng() < 0.3) {
        const step = pick(rng, ['svc', 'rf', 'knn', 'lasso', 'ridge', 'dt', 'lr']);
        const paramMap = {
          svc: { p: 'C', vals: '[0.1, 1, 10]', cls: 'SVC()' },
          rf: { p: 'max_depth', vals: '[3, 5, 10]', cls: 'RandomForestClassifier()' },
          knn: { p: 'n_neighbors', vals: '[3, 5, 9]', cls: 'KNeighborsClassifier()' },
          lasso: { p: 'alpha', vals: '[0.01, 0.1, 1.0]', cls: 'Lasso()' },
          ridge: { p: 'alpha', vals: '[0.1, 1.0, 10.0]', cls: 'Ridge()' },
          dt: { p: 'min_samples_leaf', vals: '[1, 5, 10]', cls: 'DecisionTreeClassifier()' },
          lr: { p: 'C', vals: '[0.01, 0.1, 1, 10]', cls: 'LogisticRegression()' }
        };
        const cfg = paramMap[step];
        const cv = pick(rng, [3, 5, 10]);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `Given \`pipe = Pipeline([('scaler', StandardScaler()), ('${step}', ${cfg.cls})])\`, how must you write \`param_grid\` for ${cv}-fold \`GridSearchCV\` to tune \`${cfg.p}\`?`,
          correct: `\`param_grid = {'${step}__${cfg.p}': ${cfg.vals}}\``,
          distractors: [
            `\`param_grid = {'${cfg.p}': ${cfg.vals}}\``,
            `\`param_grid = {'${step}.${cfg.p}': ${cfg.vals}}\``,
            `\`param_grid = {'${step}_${cfg.p}': ${cfg.vals}}\``
          ],
          explanation: `Scikit-learn \`Pipeline\` parameters in \`GridSearchCV\` require the double-underscore convention \`'<step_name>__<param_name>'\`, here \`'${step}__${cfg.p}'\`.`
        });
      } else {
        const cLen = randInt(rng, 2, 7);
        const gLen = randInt(rng, 2, 6);
        const cv = pick(rng, [3, 4, 5, 8, 10]);
        const fits = cLen * gLen * cv;
        const dist = numericDistractors(rng, fits, [
          cLen * gLen,
          (cLen + gLen) * cv,
          fits + 1,
          fits * 2
        ], v => `${Math.round(v)} fits`, false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `How many cross-validation fits (excluding final refit) does \`GridSearchCV(SVC(), {'C': range(${cLen}), 'gamma': range(${gLen})}, cv=${cv}).fit(X, y)\` execute?`,
          correct: `${fits} fits`,
          distractors: dist,
          explanation: `${cLen} × ${gLen} = ${cLen * gLen} parameter combinations across ${cv} folds = ${fits} CV fits.`
        });
      }
    },
    // Family 3: KFold Split Index Lengths in Python (Medium)
    (rng, chapter) => {
      const k = pick(rng, [4, 5, 8, 10]);
      const perFold = randInt(rng, 5, 80) * 5;
      const n = k * perFold;
      const trLen = n - perFold;
      const askTrain = rng() < 0.5;
      const ans = askTrain ? trLen : perFold;
      const dist = numericDistractors(rng, ans, [
        askTrain ? perFold : trLen,
        n,
        Math.round(n / 2),
        trLen - perFold
      ], v => String(Math.round(v)), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `With \`len(X) == ${n}\`, you loop \`for tr_idx, val_idx in KFold(n_splits=${k}).split(X):\`. What is \`len(${askTrain ? 'tr_idx' : 'val_idx'})\` in each iteration?`,
        correct: String(ans),
        distractors: dist,
        explanation: `Each of the ${k} folds puts ${n} / ${k} = ${perFold} indices in \`val_idx\` and ${trLen} indices in \`tr_idx\`.`
      });
    },
    // Family 4: Negated Regression Scorer Conversion (Medium)
    (rng, chapter) => {
      const rmse = randInt(rng, 2, 30);
      const mse = rmse * rmse;
      const cv = pick(rng, [3, 5, 8, 10]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `\`scores = cross_val_score(model, X, y, cv=${cv}, scoring='neg_mean_squared_error')\` has mean \`-${mse}.0\`. What does \`np.sqrt(-scores.mean())\` compute, and what is its value?`,
        correct: `Cross-validated RMSE = \`${rmse}.0\``,
        distractors: [
          `Cross-validated R² = \`${rmse}.0\``,
          `Cross-validated MSE = \`-${mse}.0\``,
          `A math domain error because MSE cannot be negated`
        ],
        explanation: `Negating \`-${mse}.0\` restores positive MSE = \`${mse}.0\`, and taking \`np.sqrt(${mse})\` yields RMSE = \`${rmse}.0\`.`
      });
    }
  ];

  // ---------- CH 16: Unsupervised machine learning (Code) ----------
  const genCodeUnsup = [
    // Family 1: PCA n_components Float vs Int (Easy/Medium)
    (rng, chapter) => {
      const pct = pick(rng, [0.8, 0.85, 0.9, 0.95, 0.99]);
      const d = randInt(rng, 20, 100);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `You fit \`pca = PCA(n_components=${pct}).fit(X_scaled)\` on a ${d}-feature dataset. What does passing the float \`${pct}\` instruct scikit-learn to do?`,
        correct: `Automatically choose the fewest principal components needed to retain at least ${Math.round(pct * 100)}% of total variance.`,
        distractors: [
          `Keep exactly ${Math.round(pct * d)} random columns without rotating.`,
          `Raise a \`ValueError\` because \`n_components\` only accepts integers.`,
          `Drop ${Math.round(pct * 100)}% of the dataset rows before fitting.`
        ],
        explanation: `When \`0 < n_components < 1\`, \`PCA\` selects the minimum number of components whose cumulative \`explained_variance_ratio_\` reaches \`${pct}\`.`
      });
    },
    // Family 2: Computing Total Retained Variance in Python (Easy)
    (rng, chapter) => {
      const r1 = randInt(rng, 35, 55) / 100;
      const r2 = randInt(rng, 18, 30) / 100;
      const r3 = randInt(rng, 5, 14) / 100;
      const tot = r1 + r2 + r3;
      const dist = numericDistractors(rng, tot, [1 - tot, r1, r1 + r2, tot / 3], v => fmtFixed(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A 3-component PCA gives \`pca.explained_variance_ratio_ == np.array([${r1.toFixed(2)}, ${r2.toFixed(2)}, ${r3.toFixed(2)}])\`. What does \`pca.explained_variance_ratio_.sum()\` return?`,
        correct: fmtFixed(tot, 2),
        distractors: dist,
        explanation: `Summing the 3 component ratios gives ${r1.toFixed(2)} + ${r2.toFixed(2)} + ${r3.toFixed(2)} = ${fmtFixed(tot, 2)} (${Math.round(tot * 100)}% total variance retained).`
      });
    },
    // Family 3: Counting DBSCAN Noise Outliers & Clusters (Hard)
    (rng, chapter) => {
      const nClusters = randInt(rng, 2, 6);
      const nNoise = randInt(rng, 3, 25);
      const eps = pick(rng, [0.3, 0.5, 0.8, 1.2]);
      const ms = pick(rng, [3, 5, 8, 10]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `After running \`labels = DBSCAN(eps=${eps}, min_samples=${ms}).fit_predict(X_scaled)\`, there are ${nClusters} clusters (labeled \`0..${nClusters - 1}\`) and ${nNoise} noise points (labeled \`-1\`). Which expression correctly counts ONLY the noise points?`,
        correct: `\`np.sum(labels == -1)\``,
        distractors: [
          `\`len(set(labels))\``,
          `\`np.sum(labels == 0)\``,
          `\`dbscan.n_outliers_\``
        ],
        explanation: `DBSCAN assigns \`-1\` to noise/outlier points, so \`np.sum(labels == -1)\` returns ${nNoise} (and cluster count excluding noise is \`len(set(labels)) - (1 if -1 in labels else 0)\`).`
      });
    },
    // Family 4: Scaling + PCA Pipeline & Silhouette Score Call (Medium)
    (rng, chapter) => {
      const k = randInt(rng, 2, 10);
      if (rng() < 0.5) {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Which snippet properly standardizes \`X\` BEFORE reducing to ${k} principal components?`,
          correct: `\`X_pca = make_pipeline(StandardScaler(), PCA(n_components=${k})).fit_transform(X)\``,
          distractors: [
            `\`X_pca = make_pipeline(PCA(n_components=${k}), StandardScaler()).fit_transform(X)\``,
            `\`X_pca = PCA(n_components=${k}, scale=True).fit_transform(X)\``,
            `\`X_pca = StandardScaler(n_components=${k}).fit_transform(X)\``
          ],
          explanation: `PCA maximizes variance, so large-scale features dominate unless \`StandardScaler()\` is applied BEFORE \`PCA\`.`
        });
      } else {
        const link = pick(rng, ['ward', 'complete', 'average']);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `How do you fit Agglomerative Hierarchical Clustering for ${k} clusters with \`'${link}'\` linkage and compute its Silhouette Score?`,
          correct: `\`labels = AgglomerativeClustering(n_clusters=${k}, linkage='${link}').fit_predict(X_s); silhouette_score(X_s, labels)\``,
          distractors: [
            `\`labels = AgglomerativeClustering(k=${k}, method='${link}').fit(X_s); silhouette_score(labels)\``,
            `\`silhouette_score(y_true, labels)\` (requires ground-truth supervised labels)`,
            `\`AgglomerativeClustering(n_clusters=${k}).inertia_\``
          ],
          explanation: `\`AgglomerativeClustering\` takes \`n_clusters\` and \`linkage\`, and \`silhouette_score(X_s, labels)\` evaluates cluster separation without needing ground-truth labels.`
        });
      }
    }
  ];

  // ---------- CH 17: K mean Clustering (Code) ----------
  const genCodeKMeans = [
    // Family 1: KMeans cluster_centers_ & labels_ Shapes (Easy)
    (rng, chapter) => {
      const n = randInt(rng, 4, 60) * 50;
      const d = randInt(rng, 2, 18);
      const k = randInt(rng, 2, 9);
      const askCenters = rng() < 0.6;
      const ans = askCenters ? `(${k}, ${d})` : `(${n},)`;
      const wrong = [`(${n}, ${k})`, `(${d}, ${k})`, `(${n}, ${d})`, `(${k},)`, `(${k}, ${d})`, `(${n},)`].filter(x => x !== ans);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `You fit \`km = KMeans(n_clusters=${k}, random_state=42).fit(X)\` where \`X.shape == (${n}, ${d})\`. What is \`km.${askCenters ? 'cluster_centers_' : 'labels_'}.shape\`?`,
        correct: `\`${ans}\``,
        distractors: sampleUnique(rng, wrong, 3).map(x => `\`${x}\``),
        explanation: askCenters
          ? `There are ${k} cluster centroids, each in ${d}-dimensional feature space: shape \`(${k}, ${d})\`.`
          : `There is 1 integer cluster label per observation across all ${n} rows: shape \`(${n},)\`.`
      });
    },
    // Family 2: Writing the Elbow Method Loop in Python (Medium)
    (rng, chapter) => {
      const kMax = pick(rng, [8, 10, 12, 15]);
      const rs = randInt(rng, 0, 100);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which Python list comprehension collects the WCSS values for \`K = 1..${kMax}\` to plot an Elbow Curve?`,
        correct: `\`[KMeans(n_clusters=k, random_state=${rs}).fit(X_s).inertia_ for k in range(1, ${kMax + 1})]\``,
        distractors: [
          `\`[KMeans(n_clusters=k, random_state=${rs}).fit(X_s).wcss_ for k in range(1, ${kMax + 1})]\``,
          `\`[KMeans(k=k).fit_predict(X_s).inertia_ for k in range(1, ${kMax + 1})]\``,
          `\`[KMeans(n_clusters=k).fit(X_s).labels_ for k in range(1, ${kMax + 1})]\``
        ],
        explanation: `After calling \`.fit(X_s)\`, each \`KMeans\` object exposes WCSS via \`.inertia_\` (and \`range(1, ${kMax + 1})\` spans 1 through ${kMax}).`
      });
    },
    // Family 3: KMeans++ Initialization & Pipeline Scaling (Medium/Hard)
    (rng, chapter) => {
      const k = randInt(rng, 3, 12);
      const nInit = pick(rng, [10, 20, "'auto'"]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which pipeline scales unscaled numeric features and runs K-Means with ${k} clusters, K-Means++ seeding, and \`n_init=${nInit}\`?`,
        correct: `\`make_pipeline(StandardScaler(), KMeans(n_clusters=${k}, init='k-means++', n_init=${nInit}, random_state=42))\``,
        distractors: [
          `\`make_pipeline(KMeans(n_clusters=${k}, init='k-means++'), StandardScaler())\``,
          `\`KMeans(k=${k}, seeding='plus', n_runs=${nInit})\``,
          `\`KMeans(n_clusters=${k}, init='random', scale=True)\``
        ],
        explanation: `\`StandardScaler()\` must precede \`KMeans\` so Euclidean distances aren't skewed by large-scale features, and \`init='k-means++'\` sets smart centroid initialization.`
      });
    },
    // Family 4: Predicting New Points vs transform() Distance Matrix (Hard)
    (rng, chapter) => {
      const k = randInt(rng, 3, 8);
      const m = randInt(rng, 5, 40);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `For a fitted \`km = KMeans(n_clusters=${k}).fit(X_train)\` and \`X_new\` with ${m} rows, what is the difference between \`km.predict(X_new)\` and \`km.transform(X_new)\`?`,
        correct: `\`predict\` returns cluster IDs of shape \`(${m},)\`; \`transform\` returns distances to every centroid with shape \`(${m}, ${k})\`.`,
        distractors: [
          `\`predict\` updates the centroids on \`X_new\`; \`transform\` returns cluster labels.`,
          `Both return identical 1D label arrays of shape \`(${m},)\`.`,
          `\`transform\` drops outlier rows and returns shape \`(${m}, 2)\`.`
        ],
        explanation: `\`km.predict(X_new)\` assigns each new sample to its nearest fixed centroid (\`(${m},)\`), while \`km.transform(X_new)\` computes the Euclidean distance from each sample to all ${k} centroids (\`(${m}, ${k})\`).`
      });
    }
  ];

  // Register curated & procedural code banks
  C.registerCurated('code', curatedCode);
  C.registerGenerators('code', "Machine Learning Basic", genCodeMLBasic);
  C.registerGenerators('code', "Linear and Polynomial Regression", genCodeLinReg);
  C.registerGenerators('code', "Feature Engineering", genCodeFeatEng);
  C.registerGenerators('code', "Encoding Categorical Variables", genCodeEncoding);
  C.registerGenerators('code', "Feature Scaling", genCodeScaling);
  C.registerGenerators('code', "L1 and L2 regularization", genCodeReg);
  C.registerGenerators('code', "Evaluating Classification model", genCodeEvalClass);
  C.registerGenerators('code', "Logistic Regression", genCodeLogReg);
  C.registerGenerators('code', "K -nearest neighbour (KNN) Classifier", genCodeKNN);
  C.registerGenerators('code', "Decision Tree Classifier", genCodeTree);
  C.registerGenerators('code', "Voting Classifier", genCodeVoting);
  C.registerGenerators('code', "Bootstrap", genCodeBootstrap);
  C.registerGenerators('code', "Bagging and Random Forest", genCodeRF);
  C.registerGenerators('code', "Support Vector Machine", genCodeSVM);
  C.registerGenerators('code', "Cross Validation", genCodeCV);
  C.registerGenerators('code', "Unsupervised machine learning", genCodeUnsup);
  C.registerGenerators('code', "K mean Clustering", genCodeKMeans);
})(typeof window !== 'undefined' ? window : globalThis);
